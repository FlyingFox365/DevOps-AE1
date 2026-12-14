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
            rp.photo_url,
            r.title AS title,
            r.created_at AS created_at,
            r.updated_at,
            COUNT(DISTINCT f.user_id) AS num_favourites
        FROM recipes r
        INNER JOIN recipe_photos rp
            ON r.id=rp.recipe_id
            AND rp.is_thumbnail = 1
        INNER JOIN favourites uf
            ON r.id=uf.recipe_id
            AND uf.user_id = ?
        LEFT JOIN favourites f
            ON r.id=f.recipe_id
        GROUP BY
            r.id,
            rp.photo_url,
            r.title,
            r.created_at,
            r.updated_at
        ORDER BY ${orderBy} ${direction}`

        const [rows] = await pool.query(sql, [userId]);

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