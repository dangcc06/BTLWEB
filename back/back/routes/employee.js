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

// ✅ CREATE employee
router.post("/", (req, res) => {
  const { name, role, birthDate, address, phone, email, salary } = req.body;
  const sql = `
    INSERT INTO nhanvien (ho_ten, chuc_vu, ngay_sinh, dia_chi, sdt, email, luong)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [name, role, birthDate, address, phone, email, salary], (err, result) => {
    if (err) {
      console.error("SQL ERROR:", err);
      return res.status(500).json({ msg: "Lỗi thêm nhân viên", error: err.message });
    }
    res.json({ msg: "Thêm thành công", id: result.insertId });
  });
});

// ✅ UPDATE employee
router.put("/:id", (req, res) => {
  const { name, role, birthDate, address, phone, email, salary } = req.body;
  const sql = `
    UPDATE nhanvien
    SET ho_ten=?, chuc_vu=?, ngay_sinh=?, dia_chi=?, sdt=?, email=?, luong=?
    WHERE ma_nv=?
  `;

  db.query(sql, [name, role, birthDate, address, phone, email, salary, req.params.id], (err, result) => {
    if (err) {
      console.error("SQL ERROR:", err);
      return res.status(500).json({ msg: "Lỗi cập nhật nhân viên", error: err.message });
    }
    res.json({ msg: "Cập nhật thành công" });
  });
});

// ✅ DELETE employee
router.delete("/:id", (req, res) => {
  const sql = "DELETE FROM nhanvien WHERE ma_nv=?";
  db.query(sql, [req.params.id], (err, result) => {
    if (err) {
      console.error("SQL ERROR:", err);
      return res.status(500).json({ msg: "Lỗi xóa nhân viên", error: err.message });
    }
    res.json({ msg: "Xóa thành công" });
  });
});

module.exports = router;
