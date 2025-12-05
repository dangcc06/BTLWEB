var express = require("express");
var router = express.Router();
var db = require("../db");

// ✅ GET all customers (role = CUSTOMER)
router.get("/all", (req, res) => {
  const sql = `
    SELECT 
      id,
      username,
      full_name,
      email,
      role
    FROM users
    WHERE role = 'CUSTOMER'
  `;

  db.query(sql, (err, rows) => {
    if (err) {
      console.error("SQL ERROR:", err);
      return res.status(500).json({ msg: "Lỗi lấy danh sách khách hàng" });
    }

    // ✅ Chuẩn dữ liệu trả về FE
    const customers = rows.map(u => ({
      id: u.id,
      username: u.username,
      name: u.full_name,
      email: u.email,
      role: u.role
    }));

    res.json(customers);
  });
});

module.exports = router;
