import { pool } from '../../../lib/db.js';

export const dynamic = 'force-dynamic';

export async function POST(request) {
try {
      const { email, username, theme} = await request.json();

      if (!username || !theme) {
            return Response.json(
            { error: 'Username & Theme are required' },
            { status: 400 }
            );
      }

      const [result] = await pool.query(
            'UPDATE users SET username = ?, theme = ? WHERE email = ?',
            [username, theme, email]
      );

      if (result.affectedRows === 0) {
            return Response.json(
            { error: 'User not found or no changes made' },
            { status: 404 }
            );
      }

      return Response.json({
            message: 'User information updated'
      });

} catch (err) {
      console.error('Failed to update user:', err);

      return Response.json(
            { error: 'Could not update user information' },
            { status: 500 }
      );
}
}