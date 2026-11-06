// Shared MySQL connection pool. Install the driver with: npm install mysql2
import mysql from 'mysql2/promise';

const globalForDb = globalThis;

export const pool =
  globalForDb.dishitPool ??
  mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
  });

// Reuse the same pool during `next dev` hot reloads
if (process.env.NODE_ENV !== 'production') {
  globalForDb.dishitPool = pool;
}
