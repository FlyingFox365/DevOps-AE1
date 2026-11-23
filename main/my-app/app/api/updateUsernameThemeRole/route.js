import { pool } from '../../../lib/db.js';

export const dynamic = 'force-dynamic';

export async function POST(request) {
try {
      const { searchParams } = new URL(request.url);
      const email = searchParams.get('email');
      if (!email) {
            return Response.json(
            { error: 'Email is required' },
            { status: 400 }
            );
      }
      const [rows] = await pool.query(
            'SELECT username, theme, role FROM users WHERE email = ? LIMIT 1',
            [email]
      );
      if (rows.length === 0) {
            return Response.json(
            { error: 'User not found' },
            { status: 404 }
            );
      }
      return Response.json({
            username: rows[0].username,
            theme: rows[0].theme,
            role: rows[0].role
      });
} catch (err) {
      console.error('Failed to find username, theme, or role for user:', err);
      return Response.json(
            { error: 'Could not retrieve user information' },
            { status: 500 }
      );
}
}
