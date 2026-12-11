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

        const {
            title,
            description,
            is_public,
            is_hidden,
            ingredients,
            steps,
            photos
        } = await request.json();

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

        await connection.query(`
            DELETE FROM recipe_photos
            WHERE recipe_id = ?
        `, [recipeId])

        for (const photo of photos ?? []) {
            await connection.query(`
                INSERT INTO recipe_photos(recipe_id, photo_url, is_thumbnail, uploaded_at)
                    VALUES(?, ?, ?, ?)
            `, [recipeId, photo[0], photo[1], now])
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

//Note to self potential security addition: adding querey to check if user "owns" a recipe.