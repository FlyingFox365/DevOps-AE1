import { pool } from '../../../lib/db.js';

export const dynamic = 'force-dynamic';

export async function POST(request) {
      try {
            const { email, username, theme } = await request.json();

            if (!email || !username || !theme) {
                  return Response.json(
                        { error: 'Email, Username & Theme are required' },
                        { status: 400 }
                  );
            }

            const [result] = await pool.query(
                  'UPDATE users SET username = ?, theme = ? WHERE email = ?',
                  [username, theme, email]
            );

            return Response.json({
                  message: 'User information updated',
                  affectedRows: result.affectedRows
            });

      } catch (err) {
            console.error('Failed to update user:', err);

            return Response.json(
                  { error: 'Could not update user information' },
                  { status: 500 }
            );
      }
}