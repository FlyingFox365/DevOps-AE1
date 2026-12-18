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

        const [rows] = await pool.query(`
            SELECT profile_picture_data,
                profile_picture_type
            FROM users
            WHERE email = ?
        `, [email]);

        if (rows.length === 0) {
            return Response.json(
            { error: 'No recipes found' },
            { status: 404 }
            );
        }

        return Response.json({
            image: rows[0].profile_picture_data ? `data:${rows[0].profile_picture_type};base64,${rows[0].profile_picture_data.toString("base64")}` : null
        })

    } catch (err) {
        console.error("Failed to retrive profile picture from database:", err)
        return Response.json(
            {
                error: 'could not retrieve profile picture information',
                sqlError: String(err)
            },
            {status: 500} 
        )
    }
}