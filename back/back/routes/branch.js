var express = require("express");
var router = express.Router();
var db = require("../db");

// ================================================
//               API DANH SÁCH CHI NHÁNH
// ================================================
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

    const branches = rows.map(b => ({
      id: b.id,
      name: b.name,
      address: b.address,
      manager: b.manager || "Không có",
      
    }));

    res.json(branches);
  });
});


// ================================================
//         🔹 API: LẤY TỒN KHO TỪNG CHI NHÁNH
// ================================================
router.get("/inventory", (req, res) => {
  const sql = `
    SELECT
      t.id,
      t.chinhanh_id,
      c.ten AS ten_chi_nhanh,
      t.tong_ton
    FROM tonkho_chinhanh t
    JOIN chinhanh c ON t.chinhanh_id = c.id
  `;

  db.query(sql, (err, rows) => {
    if (err) {
      console.error("SQL ERROR:", err);
      return res.status(500).json({ msg: "Lỗi lấy tồn kho chi nhánh" });
    }

    res.json(rows);
  });
});


// =================================================
//    🔹 API: UPDATE TỒN KHO (GỌI STORED PROCEDURE)
// =================================================
router.post("/inventory/update", (req, res) => {
  const { branch_id, amount } = req.body;

  if (!branch_id || !amount) {
    return res.status(400).json({
      msg: "Thiếu dữ liệu branch_id hoặc amount"
    });
  }

  const sql = `CALL UpdateBranchStock(?, ?)`;

  db.query(sql, [branch_id, amount], (err, result) => {
    if (err) {
      console.error("SQL ERROR:", err);
      return res.status(500).json({
        msg: "Lỗi cập nhật tồn kho",
        error: err.message
      });
    }

    res.json({ msg: "Cập nhật tồn kho thành công" });
  });
});


// ================================================
//                CRUD CHI NHÁNH
// ================================================

// CREATE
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

// UPDATE
router.put("/:id", (req, res) => {
  const { name, address, manager } = req.body;
  const sql = "UPDATE chinhanh SET ten=?, dia_chi=?, manager=? WHERE id=?";

  db.query(sql, [name, address, manager, req.params.id], (err) => {
    if (err) {
      console.error("SQL ERROR:", err);
      return res.status(500).json({ msg: "Lỗi cập nhật chi nhánh", error: err.message });
    }
    res.json({ msg: "Cập nhật thành công" });
  });
});

// DELETE
router.delete("/:id", (req, res) => {
  const sql = "DELETE FROM chinhanh WHERE id=?";
  db.query(sql, [req.params.id], (err) => {
    if (err) {
      console.error("SQL ERROR:", err);
      return res.status(500).json({ msg: "Lỗi xóa chi nhánh", error: err.message });
    }
    res.json({ msg: "Xóa thành công" });
  });
});

// Export router
module.exports = router;
