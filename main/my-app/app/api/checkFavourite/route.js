import { pool } from "@/lib/db";

export const dynamic = 'force-dynamic';

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const email = searchParams.get('email');
        const recipeId = searchParams.get('recipeId');
        if (!email || !recipeId) {
            return Response.json(
                { error: 'Email and recipe id is required' },
                { status: 400 }
            );
        }

        const [userResults] = await pool.query(`
            SELECT id
            FROM users
            WHERE email = ?
            LIMIT 1
        `, [email]);

        if (userResults.length === 0) {
            return Response.json(
            { error: 'User not found' },
            { status: 404 }
            );
        }

        const userId = userResults[0].id;

        const [result] = await pool.query(`
            SELECT *
            FROM favourites
            WHERE user_id = ?
            AND recipe_id = ?
            LIMIT 1
        `, [userId, recipeId])

        return Response.json({
            favourited: result.length > 0
        })
    } catch (err) {
        console.error(err);
        return Response.json(
            {error: "Failed to retrieve favourite information from database"},
            {status: 500}
        )
    }
}