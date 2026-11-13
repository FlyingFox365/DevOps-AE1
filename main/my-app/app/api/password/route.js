import { pool } from '../../../lib/db.js';

export const dynamic = 'force-dynamic';

export async function GET(request) {
try {
      const { searchParams } = new URL(request.url);
      const username = searchParams.get('email');
      if (!username) {
            return Response.json(
            { error: 'Username is required' },
            { status: 400 }
            );
      }
      const [rows] = await pool.query(
            'SELECT password_hash FROM users WHERE email = ? LIMIT 1',
            [username]
      );
      if (rows.length === 0) {
            return Response.json(
            { error: 'User not found' },
            { status: 404 }
            );
      }
      return Response.json({
            password: rows[0].password_hash
      });
} catch (err) {
      console.error('Failed to find password for user:', err);
      return Response.json(
            { error: 'Could not retrieve password' },
            { status: 500 }
      );
}
}
