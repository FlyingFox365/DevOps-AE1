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

        const allowedSorts = [
            "title",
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

        const sql = `
        SELECT 
            r.id,
            rp.photo_data,
            rp.photo_type,
            r.title AS title,
            r.created_at AS created_at,
            r.updated_at,
            COUNT(DISTINCT l.user_id) AS num_likes
        FROM recipes r
        INNER JOIN recipe_photos rp
            ON r.id=rp.recipe_id
            AND rp.is_thumbnail = 1
        INNER JOIN favourites uf
            ON r.id=uf.recipe_id
            AND uf.user_id = ?
        LEFT JOIN likes l
            ON r.id=l.recipe_id
        GROUP BY
            r.id,
            rp.photo_data,
            rp.photo_type,
            r.title,
            r.created_at,
            r.updated_at
        ORDER BY ${orderBy} ${direction}`

        const [rows] = await pool.query(sql, [userId]);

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


        if (rows.length === 0) {
            return Response.json(
            { error: 'No recipes found' },
            { status: 404 }
            );
        }
        return Response.json({recipes})
        /*returns:
        recipe id
        photo (just url)
        title
        date created
        date last updated
        number of favourites
        */
    } catch (err) {
        console.error("Failed to retrive favourites from database:", err)
        return Response.json(
            {error: 'could not retrieve favourites information'},
            {status: 500} 
        )
    }
}