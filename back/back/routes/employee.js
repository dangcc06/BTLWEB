var express = require("express");
var router = express.Router();
var db = require("../db");

// ================== GET ALL ==================
router.get("/", (req, res) => {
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

    const employees = rows.map(e => ({
      id: e.ma_nv,
      name: e.ho_ten,
      role: e.chuc_vu,
      birthDate: e.ngay_sinh,
      address: e.dia_chi,
      phone: e.sdt,
      email: e.email,
      salary: e.luong
    }));

    res.json(employees);
  });
});

// ================== CREATE ==================
// Tạo mới nhân viên
router.post("/", (req, res) => {
  const { name, role, birthDate, address, phone, email, salary } = req.body;

  const getMaxSql = "SELECT ma_nv FROM nhanvien ORDER BY id DESC LIMIT 1";

  db.query(getMaxSql, (err, rows) => {
    if (err) return res.status(500).json({ msg: "Lỗi khi lấy mã NV" });

    let newNumber = 1;
    if (rows.length > 0 && rows[0].ma_nv) {
      const last = parseInt(rows[0].ma_nv.replace("NV", ""), 10);
      newNumber = last + 1;
    }

    const newMaNv = "NV" + String(newNumber).padStart(3, "0");

    const insertSql = `
      INSERT INTO nhanvien (ma_nv, ho_ten, chuc_vu, ngay_sinh, dia_chi, sdt, email, luong)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
      insertSql,
      [newMaNv, name, role, birthDate, address, phone, email, salary],
      (err) => {
        if (err) {
          console.log("SQL ERROR:", err);
          return res.status(500).json({ msg: "Lỗi thêm nhân viên", err });
        }
        res.json({ msg: "Thêm thành công", ma_nv: newMaNv });
      }
    );
  });
});


// ================== UPDATE ==================
router.put("/:id", (req, res) => {
  const { name, role, birthDate, address, phone, email, salary } = req.body;

  const sql = `
    UPDATE nhanvien
    SET ho_ten=?, chuc_vu=?, ngay_sinh=?, dia_chi=?, sdt=?, email=?, luong=?
    WHERE ma_nv=?
  `;

  db.query(sql, [name, role, birthDate, address, phone, email, salary, req.params.id], (err) => {
    if (err) {
      console.error("SQL ERROR:", err);
      return res.status(500).json({ msg: "Lỗi cập nhật nhân viên", error: err.message });
    }
    res.json({ msg: "Cập nhật thành công" });
  });
});

// ================== DELETE ==================
router.delete("/:id", (req, res) => {
  const sql = "DELETE FROM nhanvien WHERE ma_nv=?";

  db.query(sql, [req.params.id], (err) => {
    if (err) {
      console.error("SQL ERROR:", err);
      return res.status(500).json({ msg: "Lỗi xóa nhân viên", error: err.message });
    }
    res.json({ msg: "Xóa thành công" });
  });
});

// ================== EXPORT CUỐI FILE ==================
module.exports = router;
