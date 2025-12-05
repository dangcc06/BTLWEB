var express = require("express");
var router = express.Router();
var db = require("../db");

// GET all branches
router.get("/all", (req, res) => {
  const sql = `
    SELECT 
      id,
      ten AS name,
      dia_chi AS address,
      manager
    FROM chinhanh
  `;

  db.query(sql, (err, rows) => {
    if (err) {
      console.error("SQL ERROR:", err);
      return res.status(500).json({ msg: "Lỗi lấy danh sách chi nhánh" });
    }

    // Chuẩn dữ liệu trả về FE
    const branches = rows.map(b => ({
      id: b.id,
      name: b.name,
      manager: b.manager || "Không có",
      inventoryCount: 0  // sau này tính theo xuất kho
    }));

    res.json(branches);
  });
});

module.exports = router;

// ✅ CREATE branch
router.post("/", (req, res) => {
  const { name, address, manager } = req.body;
  const sql = "INSERT INTO chinhanh (ten, dia_chi, manager) VALUES (?, ?, ?)";

  db.query(sql, [name, address, manager], (err, result) => {
    if (err) {
      console.error("SQL ERROR:", err);
      return res.status(500).json({ msg: "Lỗi thêm chi nhánh", error: err.message });
    }
    res.json({ msg: "Thêm thành công", id: result.insertId });
  });
});

// ✅ UPDATE branch
router.put("/:id", (req, res) => {
  const { name, address, manager } = req.body;
  const sql = "UPDATE chinhanh SET ten=?, dia_chi=?, manager=? WHERE id=?";

  db.query(sql, [name, address, manager, req.params.id], (err, result) => {
    if (err) {
      console.error("SQL ERROR:", err);
      return res.status(500).json({ msg: "Lỗi cập nhật chi nhánh", error: err.message });
    }
    res.json({ msg: "Cập nhật thành công" });
  });
});

// ✅ DELETE branch
router.delete("/:id", (req, res) => {
  const sql = "DELETE FROM chinhanh WHERE id=?";
  db.query(sql, [req.params.id], (err, result) => {
    if (err) {
      console.error("SQL ERROR:", err);
      return res.status(500).json({ msg: "Lỗi xóa chi nhánh", error: err.message });
    }
    res.json({ msg: "Xóa thành công" });
  });
});

module.exports = router;
