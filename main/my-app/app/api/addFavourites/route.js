import { pool } from "@/lib/db";

export const dynamic = 'force-dynamic';

export async function POST(request) {

    let connection;
    let transactionStarted = false;

    try {
        connection = await pool.getConnection();

        const { searchParams } = new URL(request.url);
        const email = searchParams.get('email');
        const recipeId = searchParams.get('recipeId');
        if (!email || !recipeId) {
            return Response.json(
                { error: 'Email and recipe id is required' },
                { status: 400 }
            );
        }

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
        transactionStarted = true;

        const userId = userResults[0].id

        const now = new Date();

        await connection.query(`
            INSERT INTO favourites(user_id, recipe_id, created_at)
                VALUES (?, ?, ?)
        `, [
            userId, 
            recipeId,
            now
        ]);

        await connection.commit();

        return Response.json({
            success: true,
            recipeId: recipeId,
            userId: userId
        });
    } catch(err) {
        if (connection && transactionStarted) {
            await connection.rollback();
        }
        console.error(err);
        return Response.json(
            {error: "Failed to add favourites"},
            {status: 500}
        )
    } finally {
        if (connection) {
            connection.release();
        }
    }
}