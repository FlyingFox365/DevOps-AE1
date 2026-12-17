import { pool } from "@/lib/db";

export let dynamic = 'force-dynamic';

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);

        const allowedSorts = [
            "title",
            "num_likes",
            "created_at",
            "ASC",
            "DESC"
        ]

        let orderBy = searchParams.get('order') || "title";
        let direction = searchParams.get('direction') || "ASC"
        if (!allowedSorts.includes(orderBy)) {
            orderBy = 'title';
        }
        if (!allowedSorts.includes(direction)) {
            direction = 'ASC'
        }

        const sql = `
        SELECT 
            recipes.id,
            recipe_photos.photo_data,
            recipe_photos.photo_type,
            recipes.title AS title,
            recipes.created_at AS created_at,
            recipes.updated_at,
            COUNT(likes.user_id) AS num_likes
        FROM recipes
        INNER JOIN recipe_photos
            ON recipes.id=recipe_photos.recipe_id
            AND is_thumbnail = 1
        LEFT JOIN likes
            ON recipes.id=likes.recipe_id
        WHERE recipes.is_hidden = 0
        GROUP BY
            recipes.id,
            recipe_photos.photo_data,
            recipe_photos.photo_type,
            recipes.title,
            recipes.created_at,
            recipes.updated_at
        ORDER BY ${orderBy} ${direction}`

        const [rows] = await pool.query(sql);

        if (rows.length === 0) {
            return Response.json(
            { error: 'No recipes found' },
            { status: 404 }
            );
        }

        const recipes = rows.map((recipe) => {
            return {
                id: recipe.id,
                photo_id: recipe.photo_id,
                title: recipe.title,
                created_at: recipe.created_at,
                updated_at: recipe.updated_at,
                num_likes: recipe.num_likes,

                image: recipe.photo_data ? `data:${recipe.photo_type};base64,${recipe.photo_data.toString("base64")}` : null
            };
        });

        return Response.json({
            RecipeDetails: recipes
        })
        /*returns:
        recipe id
        thumbnail photo
        title
        date created
        date last updated
        number of likes
        */
    } catch (err) {
        console.error("Failed to retrive recipes from database:", err)
        return Response.json(
            {
                error: 'could not retrieve recipe information',
                sqlError: String(err)
            },
            {status: 500} 
        )
    }
}