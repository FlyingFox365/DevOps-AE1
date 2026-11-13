import { pool } from '../../../lib/db.js';

export const dynamic = 'force-dynamic';

export async function GET() {
      try {
      const [rows] = await pool.query(
            'SELECT email FROM users ORDER BY username'
      );

      return Response.json({ emails: rows.map((row) => row.email) });
      } catch (err) {
      console.error('Failed to load emails:', err);
      return Response.json(
            { error: 'Could not load emails' },
            { status: 500 }
      );
      }
}
