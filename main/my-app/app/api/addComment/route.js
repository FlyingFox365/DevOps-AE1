import { pool } from "@/lib/db";

export const dynamic = 'force-dynamic';

export async function POST(request) {

    let connection;
    let transactionStarted = false

    try {
        connection = await pool.getConnection();

        const { searchParams } = new URL(request.url);
        const email = searchParams.get('email');
        const recipeId = searchParams.get('recipeId');
        const parentCommentId = searchParams.get('parentCommentId')
        if (!email || !recipeId) {
            return Response.json(
                { error: 'Email and recipe id is required' },
                { status: 400 }
            );
        }

        const {
            body,
            is_hidden,
        } = await request.json();

        const [userResults] = await connection.query(`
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

        const [recipeRows] = await connection.query(`
            SELECT id
            FROM recipes
            WHERE id = ?
        `, [recipeId])

        if (recipeRows.length === 0) {
            return Response.json(
                { error: 'Recipe not found' },
                { status: 404 }
            )
        }


        await connection.beginTransaction();
        transactionStarted = true

        const userId = userResults[0].id;

        const now = new Date();

        let commentId;

        if (parentCommentId) {
            const [results] = await connection.query(`
                INSERT INTO comments(recipe_id, user_id, parent_comment_id, body, is_hidden, created_at, updated_at)
                    VALUES (?, ?, ?, ?, ?, ?, ?)
            `, [
                recipeId, 
                userId,
                parentCommentId,
                body,
                is_hidden,
                now,
                now
            ]);

            commentId = results.insertId
        } else {
            const [results] = await connection.query(`
                INSERT INTO comments(recipe_id, user_id, body, is_hidden, created_at, updated_at)
                    VALUES (?, ?, ?, ?, ?, ?)
            `, [
                recipeId, 
                userId,
                body,
                is_hidden,
                now,
                now
            ]);

            commentId = results.insertId
        }

        await connection.commit();

        return Response.json({
            success: true,
            commentId: commentId
        });
    } catch(err) {
        if (connection && transactionStarted) {
            await connection.rollback();
        }
        console.error(err);
        return Response.json(
            {error: "Failed to add comment"},
            {status: 500}
        )
    } finally {
        if (connection && transactionStarted) {
            connection.release();
        }
    }
}