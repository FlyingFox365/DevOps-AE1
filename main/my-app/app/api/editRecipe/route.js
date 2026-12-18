import { pool } from "@/lib/db";

export const dynamic = 'force-dynamic';

export async function POST(request) {

    let connection;
    let transactionStarted = false

    try {
        connection = await pool.getConnection();

        const { searchParams } = new URL(request.url);
        const recipeId = searchParams.get('recipeId');
        if (!recipeId) {
            return Response.json(
                { error: 'recipe id is required' },
                { status: 400 }
            );
        }

        const formData = await request.formData();

        const title = formData.get("title");
        const description = formData.get("description");
        const is_public = formData.get("is_public") === "true";
        const is_hidden = formData.get("is_hidden") === "true";
        const ingredients = JSON.parse(formData.get("ingredients"));
        const steps = JSON.parse(formData.get("steps"));
        const photos = formData.getAll("photos");

        const [recipeRows] = await connection.query(`
            SELECT id
            FROM recipes
            WHERE id = ?
        `, [recipeId])

        if (recipeRows.length === 0) {
            return Response.json(
                { error: 'Recipe not found' },
                { status: 404 }
            )
        }

        await connection.beginTransaction();
        transactionStarted = true

        const now = new Date();

        const [recipeResults] = await connection.query(`
            UPDATE recipes
            SET title = ?,
                description = ?,
                is_public = ?,
                is_hidden = ?,
                updated_at = ?
            WHERE id = ?
        `, [
            title,
            description,
            is_public,
            is_hidden,
            now,
            recipeId
        ]);

        if (recipeResults.affectedRows === 0) {
            throw new Error("Recipe update failed");
            // if (connection) {
            //     await connection.rollback();
            // }
            // return Response.json(
            //     { error: "Recipe update failed" },
            //     { status: 500 }
            // )
        }

        await connection.query(`
            DELETE FROM recipe_ingredients
            WHERE recipe_id = ?
        `, [recipeId])

        let count = 0;
        for (const ingredient of ingredients  ?? []) {
            count ++;
            await connection.query(`
                INSERT INTO recipe_ingredients(recipe_id, name, quantity, position)
                    VALUES (?, ?, ?, ?)
            `, [recipeId, ingredient[0], ingredient[1], count]);
        }

        await connection.query(`
            DELETE FROM recipe_steps
            WHERE recipe_id = ?
        `, [recipeId])

        count = 0;
        for (const step of steps  ?? []) {
             count ++;
            await connection.query(`
                INSERT INTO recipe_steps(recipe_id, step_number, instruction)
                    VALUES(?, ?, ?)
            `, [recipeId, count, step]);
        }

        if (photos.length > 0) {
            await connection.query(`
                DELETE FROM recipe_photos
                WHERE recipe_id = ?
            `, [recipeId]);

            for (const photo of photos ?? []) {
                const photoBuffer = Buffer.from(
                    await photo.arrayBuffer()
                );

                const photoType = photo.type

                await connection.query(`
                    INSERT INTO recipe_photos(recipe_id, photo_data, photo_type, is_thumbnail, uploaded_at)
                        VALUES(?, ?, ?, ?, ?)
                `, [recipeId, photoBuffer, photoType, true, now]);
            }
        }

        await connection.commit();

        return Response.json({
            success: true,
            recipeId: recipeId
        });
    } catch(err) {
        if (connection && transactionStarted) {
            await connection.rollback();
        }
        console.error(err);

        return Response.json(
            {error: "Failed to update recipe"},
            {status: 500}
        );
    } finally {
        if (connection) {
            connection.release();
        }
    }
}

export async function DELETE(request) {
    let connection;
    let transactionStarted = false;

    try {
        const { searchParams } = new URL(request.url);
        const recipeId = searchParams.get("recipeId");
        const email = searchParams.get('email');

        if (!email) {
            return Response.json(
                { error: 'Email is required' },
                { status: 400 }
            );
        }

        if (!recipeId) {
            return Response.json(
                { error: 'recipe id is required' },
                { status: 400 }
            );
        }

        connection = await pool.getConnection();

        await connection.beginTransaction();
        transactionStarted = true

        const [recipeRows] = await connection.query(`
            SELECT recipes.id
            FROM recipes
            INNER JOIN users
                ON recipes.user_id = users.id
            WHERE recipes.id = ?
                AND users.email = ?
            FOR UPDATE
        `, [recipeId, email]);

        if (recipeRows.length === 0) {
            await connection.rollback();
            transactionStarted = false;

            return Response.json(
                { error: "recipe not found" },
                { status: 404 }
            );
        }

        await connection.query(`
            DELETE FROM recipe_ingredients
            WHERE recipe_id = ?
        `, [recipeId]);

        await connection.query(`
            DELETE FROM recipe_steps
            WHERE recipe_id = ?
        `, [recipeId])

        await connection.query(`
            DELETE FROM recipe_photos
            WHERE recipe_id = ?
        `, [recipeId])

        await connection.query(`
            DELETE FROM likes
            WHERE recipe_id = ?
        `, [recipeId])

        await connection.query(`
            DELETE FROM favourites
            WHERE recipe_id = ?
        `, [recipeId])

        await connection.query(`
            DELETE FROM comments
            WHERE recipe_id = ?
        `, [recipeId])

        // await connection.query(`
        //     DELETE FROM reports
        //     WHERE recipe_id = ?
        // `, [recipeId])

        // await connection.query(`
        //     DELETE FROM moderation_log
        //     WHERE target_recipe_id = ?
        // `, [recipeId])

        const [deleteResults] = await connection.query(`
            DELETE FROM recipes
            WHERE id = ?
        `, [recipeId]);

        if (deleteResults.affectedRows === 0) {
            throw new Error("Recipe deletion failed");
        }

        await connection.commit();
        transactionStarted = false;

        return Response.json({
            success: true,
            recipeId: recipeId
        })
    } catch(err) {
        if (connection && transactionStarted) {
            try {
                await connection.rollback();
            } catch (rollbackError) {
                console.error("Rollback failed:", rollbackError);
            }
        }
        console.error("DELETE RECIPE ERROR:", err);

        if (err.code === "ER_ROW_IS_REFERENCED_2") {
            return Response.json(
                { error: "There are records in other tables preventing the deletion of this recipe" },
                { status: 409 }
            )
        }

        return Response.json(
            {error: "Failed to delete recipe"},
            {status: 500}
        );
    } finally {
        if (connection) {
            connection.release();
        }
    }
}

//Note to self potential security addition: adding querey to check if user "owns" a recipe.