import { pool } from "@/lib/db";

export const dynamic = 'force-dynamic';

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const recipeId = searchParams.get('recipeId');

        if (!recipeId) {
            return Response.json(
                { error: 'recipe id is required' },
                { status: 400 }
            );
        }

        const [rows] = await pool.query(`
            SELECT 
                c.id,
                r.title,
                u.username,
                u.profile_picture_data,
                u.profile_picture_type,
                c.parent_comment_id,
                c.body,
                c.is_hidden,
                c.created_at,
                c.updated_at
            FROM comments c
            INNER JOIN recipes r
                ON c.recipe_id = r.id
            INNER JOIN users u
                ON c.user_id = u.id
            WHERE r.id = ? AND c.is_hidden = 0
            ORDER BY c.created_at DESC
        `, [recipeId]);

        const commentsWithPictures = rows.map(comment => ({
            id: comment.id,
            username: comment.username,
            body: comment.body,

            profilePicture: comment.profile_picture_data
                ? `data:${comment.profile_picture_type};base64,${Buffer.from(comment.profile_picture_data).toString("base64")}`
                : null
        }));

        return Response.json({
            Comments: commentsWithPictures
        });

    } catch (err) {
        console.error("Failed to retrieve comments from database:", err);

        return Response.json(
            { error: 'could not retrieve comment information' },
            { status: 500 }
        );
    }
}