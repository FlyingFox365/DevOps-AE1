import { pool } from '../../../lib/db.js';

export const dynamic = 'force-dynamic';

export async function GET(request) {
try {
      const { searchParams } = new URL(request.url);

      const email = searchParams.get('email');
      const orderBy = searchParams.get('orderBy') || 'title';
      const direction = searchParams.get('direction') || 'ASC';

      if (!email) {
            return Response.json(
            { error: 'Email is required' },
            { status: 400 }
            );
      }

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
            WHERE users.email = ?
            ORDER BY recipes.${orderBy} ${direction}`,
            [email]
      );

      return Response.json({
            RecipeDetails: rows
      });

} catch (err) {
      console.error('Failed to find recipe', err);

      return Response.json(
            { error: 'Could not retrieve Recipe' },
            { status: 500 }
      );
}
}