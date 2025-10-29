const knex = require('knex');
require('dotenv').config();

const knexConfig = {
  client: process.env.DB_CLIENT,
  connection: {
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE,
  },
  pool: {
    min: 2,
    max: 10
  }
};

const db = knex(knexConfig);

// Kiểm tra kết nối
db.raw('SELECT 1 as result')
  .then(() => {
    console.log('MySQL Database connected successfully!');
  })
  .catch((err) => {
    console.error('Database connection failed:', err);
    process.exit(1);
  });

module.exports = db;
