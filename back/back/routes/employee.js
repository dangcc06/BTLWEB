var express = require("express");
var router = express.Router();
var db = require("../db");

// ✅ GET all employees
router.get("/all", (req, res) => {
  const sql = `
    SELECT 
      ma_nv,
      ho_ten,
      chuc_vu,
      ngay_sinh,
      dia_chi,
      sdt,
      email,
      luong
    FROM nhanvien
  `;

  db.query(sql, (err, rows) => {
    if (err) {
      console.error("SQL ERROR:", err);
      return res.status(500).json({ msg: "Lỗi lấy danh sách nhân viên" });
    }

    // ✅ Chuẩn dữ liệu trả về FE
    const employees = rows.map(e => ({
      id: e.ma_nv,           // FE dùng id
      name: e.ho_ten,        // tên nhân viên
      role: e.chuc_vu,      // chức vụ
      birthDate: e.ngay_sinh,
      address: e.dia_chi,
      phone: e.sdt,
      email: e.email,
      salary: e.luong
    }));

    res.json(employees);
  });
});

module.exports = router;
