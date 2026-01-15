// db.js
const mysql = require('mysql2/promise');
require('dotenv').config(); // Untuk mengelola environment variables

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'expressjs',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Tes koneksi saat aplikasi mulai
pool.getConnection()
  .then(conn => {
    console.log('Berhasil terhubung ke MySQL');
    conn.release();
  })
  .catch(err => {
    console.error('Gagal terhubung ke MySQL:', err);
  });
module.exports = pool;