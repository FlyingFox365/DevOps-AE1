import { pool } from "@/lib/db";

export const dynamic = 'force-dynamic';

export async function DELETE(request) {
      let connection;
      let transactionStarted = false;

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

            await connection.beginTransaction();
            transactionStarted = true;

            const [results] = await connection.query(`
                  DELETE FROM comments
                  WHERE id = ?`, [commentId]);

            if (results.affectedRows === 0) {
                  throw new Error("Comment deletion failed");
            }

            await connection.commit();

            return Response.json({
                  success: true,
                  commentId: commentId
            });

      } catch (err) {
            if (connection && transactionStarted) {
                  await connection.rollback();
            }

            console.error(err);

            return Response.json(
                  { error: "Failed to delete comment" },
                  { status: 500 }
            );
      } finally {
            if (connection) {
                  connection.release();
            }
      }
      }