import { pool } from '../../../lib/db.js';

export const dynamic = 'force-dynamic';

export async function GET(request) {

try {
      const { searchParams } = new URL(request.url);
      const recipeId = searchParams.get('id');
      const [rows] = await pool.query(
      `SELECT
            id,
            title,
            description,
            created_at
      FROM recipes
      WHERE id = ?`,
      [recipeId]
      );

      const [ingredientsRows] = await pool.query(
      `SELECT
            name,
            quantity,
            position
      FROM recipe_ingredients
      WHERE recipe_id = ?
      ORDER BY position ASC`,
      [recipeId]
);

      const [stepRows] = await pool.query(
      `SELECT
            step_number,
            instruction
      FROM recipe_steps
      WHERE recipe_id = ?
      ORDER BY step_number ASC`,
      [recipeId]
);

      if (rows.length === 0) {
    return Response.json(
        { error: "Recipe not found" },
        { status: 404 }
    );
}
 
      return Response.json({
      recipe: {
            ...rows[0],
            ingredients: ingredientsRows,
            steps: stepRows
      }
      });

} catch (err) {
      console.error('Failed to find recipe', err);

      return Response.json(
            { error: 'Could not retrieve Recipe' },
            { status: 500 }
      );
}
}