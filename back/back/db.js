const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Trandang@x142006tb',  
  database: 'ql_cuahang'
});

module.exports = db;
