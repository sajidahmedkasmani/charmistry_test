// import mysql from 'mysql2/promise';

// const globalForDb = globalThis as unknown as { pool?: mysql.Pool };

// export const pool =
//   globalForDb.pool ??
//   mysql.createPool({
//     host: process.env.DB_HOST,
//     port: Number(process.env.DB_PORT ?? 3306),
//     user: process.env.DB_USER,
//     password: process.env.DB_PASSWORD,
//     database: process.env.DB_NAME,
//     waitForConnections: true,
//     connectionLimit: 10,
//     queueLimit: 0,
//   });

// if (process.env.NODE_ENV !== 'production') globalForDb.pool = pool;

import mysql from 'mysql2/promise';

const globalForDb = globalThis as unknown as { pool?: mysql.Pool };

const poolConfig = process.env.DATABASE_URL
  ? { uri: process.env.DATABASE_URL }
  : {
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT ?? 3306),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    };

export const pool =
  globalForDb.pool ??
  mysql.createPool({
    ...poolConfig,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
  });

if (process.env.NODE_ENV !== 'production') globalForDb.pool = pool;