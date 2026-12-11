import { pool } from "@/lib/db";

export let dynamic = 'force-dynamic';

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
            SELECT c.id,
                r.title,
                u.username,
                c.parent_comment_id,
                c.body,
                c.is_hidden,
                c.created_at,
                c.updated_at
            FROM comments c
            INNER JOIN recipes r
                ON c.recipe_id=r.id
            INNER JOIN users u
                ON c.user_id=u.id
            WHERE r.id = ?
            ORDER BY c.created_at DESC
        `, [recipeId]);

        if (rows.length === 0) {
            return Response.json(
            { error: 'No comments found' },
            { status: 404 }
            );
        }
        return Response.json({
            id: rows[0].id,
            title: rows[0].title,
            username: rows[0].username,
            parent_comment_id: rows[0].parent_comment_id,
            body: rows[0].body,
            is_hidden: rows[0].is_hidden,
            created_at: rows[0].created_at,
            updated_at: rows[0].updated_at
        })
        
    } catch (err) {
        console.error("Failed to retrive comments from database:", err)
        return Response.json(
            {error: 'could not retrieve comment information'},
            {status: 500} 
        )
    }
}