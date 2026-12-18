import { pool } from "@/lib/db";

export let dynamic = 'force-dynamic';

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const recipeId = searchParams.get('id');

        const [rows] = await pool.query(`
            SELECT photo_data,
                photo_type
            FROM recipe_photos
            WHERE recipe_id = ?
            AND is_thumbnail = 1
            LIMIT 1
        `, [recipeId]);

        if (rows.length === 0) {
            return Response.json(
            { error: 'No recipes found' },
            { status: 404 }
            );
        }

        return Response.json({
            image: rows[0].photo_data ? `data:${rows[0].photo_type};base64,${rows[0].photo_data.toString("base64")}` : null
        })

    } catch (err) {
        console.error("Failed to retrive image from database:", err)
        return Response.json(
            {
                error: 'could not retrieve image information',
                sqlError: String(err)
            },
            {status: 500} 
        )
    }
}