import { pool } from "@/lib/db";

export const dynamic = 'force-dynamic';

export async function DELETE(request) {
let connection;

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

      const [results] = await connection.query(
            `UPDATE comments
            SET is_hidden = 1
            WHERE id = ?`,
            [commentId]
      );

      if (results.affectedRows === 0) {
            return Response.json(
            { error: 'Comment not found' },
            { status: 404 }
            );
      }

      return Response.json({
            success: true,
            commentId: commentId
      });

} catch (err) {
      console.error("Delete comment error:", err);

      return Response.json(
            { error: "Failed to hide comment" },
            { status: 500 }
      );

} finally {
      if (connection) connection.release();
}
}