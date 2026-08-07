// db.js
const { Pool } = require('pg');

// Configura i parametri di connessione
const pool = new Pool({
  user: 'warehouse',
  host: 'db',
  database: 'warehouse_db',
  password: 'Ask!Me021?',
  port: 5432,
});

module.exports = {
  query: (text, params) => pool.query(text, params),
};