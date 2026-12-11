import { pool } from "@/lib/db";

export const dynamic = 'force-dynamic';

export async function POST(request) {

    let connection; 
    let transactionStarted = false

    try {
        connection = await pool.getConnection();

        const { searchParams } = new URL(request.url);
        const email = searchParams.get('email');
        if (!email) {
            return Response.json(
                { error: 'Email is required' },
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

        const [userResults] = await connection.query(`
            SELECT id
            FROM users
            WHERE email = ?
            LIMIT 1
        `, [email])

        if (userResults.length === 0) {
            return Response.json(
            { error: 'User not found' },
            { status: 404 }
            );
        }

        await connection.beginTransaction();
        transactionStarted = true

        const userId = userResults[0].id

        const now = new Date();

        const [recipeResult] = await connection.query(`
            INSERT INTO recipes(user_id, title, description, is_public, is_hidden, created_at, updated_at)
                VALUES (?, ?, ?, ?, ?, ?, ?)
        `, [
            userId, 
            title,
            description,
            is_public,
            is_hidden,
            now,
            now
        ]);

        const recipeId = recipeResult.insertId;
        // const ingredientIds = []
        // const stepIds = []
        // const photoIds = []

        let count = 0;
        for (const ingredient of ingredients  ?? []) {
            count ++;
            await connection.query(`
                INSERT INTO recipe_ingredients(recipe_id, name, quantity, position)
                    VALUES (?, ?, ?, ?)
            `, [recipeId, ingredient[0], ingredient[1], count]);
        }

        count = 0;
        for (const step of steps  ?? []) {
             count ++;
            await connection.query(`
                INSERT INTO recipe_steps(recipe_id, step_number, instruction)
                    VALUES(?, ?, ?)
            `, [recipeId, count, step]);
        }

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
            {error: "Failed to create recipe"},
            {status: 500}
        );
    } finally {
        if (connection) {
            connection.release();
        }
    }
}