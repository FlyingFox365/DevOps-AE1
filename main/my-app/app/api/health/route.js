// GET /api/health: used to check the app can reach the database
import { pool } from '../../../lib/db.js';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await pool.query('SELECT 1');
    return Response.json({ status: 'ok', db: 'connected' });
  } catch (err) {
    console.error('Health check failed:', err.message);
    return Response.json({ status: 'error', db: 'unreachable' }, { status: 503 });
  }
}
