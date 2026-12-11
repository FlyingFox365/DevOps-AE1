import { pool } from '../../../lib/db.js';

export const dynamic = 'force-dynamic';

export async function GET(request) {
try {
      const { searchParams } = new URL(request.url);
      const orderBy = searchParams.get('orderBy') || 'title';
      const direction = searchParams.get('direction') || 'ASC';

      const [rows] = await pool.query(
            `SELECT
            recipes.id AS recipeID,
            recipes.title AS recipeName,
            recipe_photos.id AS photoID
            FROM users
            JOIN recipes
            ON recipes.user_id = users.id
            LEFT JOIN recipe_photos
            ON recipe_photos.recipe_id = recipes.id
            ORDER BY recipes.${orderBy} ${direction}`
      );

      return Response.json({
            RecipeDetails: rows
      });

} catch (err) {
      console.error('Failed to find recipes', err);

      return Response.json(
            { error: 'Could not retrieve Recipes' },
            { status: 500 }
      );
}
}