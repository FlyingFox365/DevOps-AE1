import { pool } from "@/lib/db";

export const dynamic = 'force-dynamic';

export async function POST(request) {

let connection;
let transactionStarted = false

try {
      connection = await pool.getConnection();

      const { searchParams } = new URL(request.url);
      const recipeId = searchParams.get('recipeId');
            
      if (!recipeId) {
            return Response.json(
            { error: 'recipe id is required' },
            { status: 400 }
            );
      }

      const {
            is_public,
            is_hidden
      } = await request.json();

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

      const [recipeResults] = await connection.query(`
            UPDATE recipes
            SET is_public = ?,
            is_hidden = ?,
            WHERE id = ?
      `, [
            is_public,
            is_hidden,
            recipeId
      ]);


      await connection.commit();

      return Response.json({
            success: true,
            recipeId: recipeId
      });
} catch(err) {
      if (connection && transactionStarted) {
            await connection.rollback();
      }
      console.error(err);

      return Response.json(
            {error: "Failed to update recipe"},
            {status: 500}
      );
} finally {
      if (connection) {
            connection.release();
      }
}
}