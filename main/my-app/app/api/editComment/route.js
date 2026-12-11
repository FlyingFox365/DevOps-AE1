import { pool } from "@/lib/db";

export const dynamic = 'force-dynamic';

export async function POST(request) {

    let connection;
    let transactionStarted = false

    try {
        connection = await pool.getConnection();

        const { searchParams } = new URL(request.url);
        const commentId = searchParams.get('commentId');
        if (!commentId) {
            return Response.json(
                { error: 'Comment id is required' },
                { status: 400 }
            );
        }

        const {
            body,
            is_hidden,
        } = await request.json();

        await connection.beginTransaction();
        transactionStarted = true

        const now = new Date();


        const [results] = await connection.query(`
            UPDATE comments
            SET body = ?,
                is_hidden = ?,
                updated_at = ?
            WHERE id = ?
        `, [
            body,
            is_hidden,
            now,
            commentId
        ]);

        
        if (results.affectedRows === 0) {
            throw new Error("Comment update failed");
        }

        await connection.commit();

        return Response.json({
            success: true,
            commentId: commentId,
            changedRows: results.changedRows
        });
    } catch(err) {
        if (connection && transactionStarted) {
            await connection.rollback();
        }
        console.error(err);
        return Response.json(
            {error: "Failed to edit comment"},
            {status: 500}
        )
    } finally {
        if (connection) {
            connection.release();
        }
    }
}