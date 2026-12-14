import { pool } from "@/lib/db";

export let dynamic = 'force-dynamic';

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const email = searchParams.get('email');
        if (!email) {
            return Response.json(
                { error: 'Email is required' },
                { status: 400 }
            );
        }

        const [userResults] = await pool.query(`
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

        const userId = userResults[0].id

        const allowedSorts = [
            "title ASC",
            "title DESC",
            "num_likes ASC",
            "num_likes DESC",
            "created_at ASC",
            "created_at DESC"

        ]

        let orderBy = searchParams.get('order')  || "num_likes DESC";
        if (!allowedSorts.includes(orderBy)) {
            orderBy = 'title';
        }
        if (!allowedSorts.includes(direction)) {
            direction = 'ASC'
        }

        const sql = `
        SELECT 
            recipes.id,
            recipe_photos.id,
            recipes.title AS title,
            recipes.created_at AS created_at,
            recipes.updated_at,
            COUNT(likes.user_id) AS num_likes
        FROM recipes
        INNER JOIN recipe_photos
            ON recipes.id=recipe_photos.recipe_id
            AND recipe_photos.is_thumbnail = 1
        RIGHT JOIN likes
            ON recipes.id=likes.recipe_id
        WHERE recipes.user_id = ${userId}
        GROUP BY
            recipes.id,
            recipe_photos.id,
            recipes.title,
            recipes.created_at,
            recipes.updated_at
        ORDER BY ${orderBy}`

        const [rows] = await pool.query(sql);

        if (rows.length === 0) {
            return Response.json(
            { error: 'No recipes found' },
            { status: 404 }
            );
        }
        return Response.json({rows})
        /*returns:
        recipe id
        photo (just url)
        title
        date created
        date last updated
        number of likes
        */
    } catch (err) {
        console.error("Failed to retrive recipes from database:", err)
        return Response.json(
            {error: 'could not retrieve recipe information'},
            {status: 500} 
        )
    }
}