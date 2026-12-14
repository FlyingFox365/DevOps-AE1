import { pool } from "@/lib/db";

export const dynamic = 'force-dynamic';

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const recipeId = searchParams.get('recipeId');
        if (!recipeId) {
            return Response.json(
                {error: "Recipe ID required"},
                {status: 400}
            );
        }

        const [rows] = await pool.query(`
            SELECT 
                recipes.id,
                COUNT(likes.user_id) AS num_likes
            FROM recipes
            RIGHT JOIN likes
                ON recipes.id=likes.recipe_id
            WHERE recipes.id = ?
        `, [recipeId]);

        if (rows.length === 0) {
            return Response.json(
            { error: 'Recipe not found' },
            { status: 404 }
            );
        }
        return Response.json({
            num_likes: rows[0].num_likes
        })

    } catch (err) {
        console.error("Failed to retrive likes from database:", err)
        return Response.json(
            {error: 'could not retrieve likes'},
            {status: 500} 
        )
    }
}