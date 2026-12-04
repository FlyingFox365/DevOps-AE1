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
                users.username,
                recipes.title AS title,
                recipes.description,
                recipes.created_at AS created_at,
                recipes.updated_at,
                COUNT(likes.user_id) AS num_likes,
                COUNT(favourites.user_id) AS num_favourites
            FROM recipes
            INNER JOIN users
                ON recipes.user_id=users.id
            RIGHT JOIN likes
                ON recipes.id=likes.recipe_id
            RIGHT JOIN favourites
                ON recipes.id=favourites.recipe_id
            WHERE recipes.id = ?
        `, [recipeId]);

        if (rows.length === 0) {
            return Response.json(
            { error: 'Recipe not found' },
            { status: 404 }
            );
        }
        return Response.json({rows})

    } catch (err) {
        console.error("Failed to retrive a recipe from database:", err)
        return Response.json(
            {error: 'could not retrieve recipe information'},
            {status: 500} 
        )
    }
}