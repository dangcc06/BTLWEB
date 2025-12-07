const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Tungthanh06.",   // ← nhập đúng password MySQL của m
  database: "ql_cuahang"
});

db.connect(err => {
  if (err) {
    console.error("❌ MySQL CONNECT ERROR:", err);
    return;
  }
  console.log("✅ MySQL connected!");
});

module.exports = db;
