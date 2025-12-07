var express = require("express");
var router = express.Router();
var db = require("../db");

// ==========================
// Lấy danh sách sản phẩm
// ==========================
router.get("/", function (req, res) {
  const sql = "SELECT * FROM mathang WHERE is_deleted = 0";

  db.query(sql, (err, results) => {
    if (err) {
      console.error("SQL ERROR:", err);
      return res.status(500).json({ msg: "Lỗi server!" });
    }
    res.json(results);
  });
});

// ==========================
// Thêm sản phẩm mới
// ==========================
router.post("/", (req, res) => {
  const { tenMatHang, soLuongTon, donGia, image_url, moTa } = req.body;

  const sql =
    "INSERT INTO mathang (tenMatHang, soLuongTon, donGia, image_url, moTa) VALUES (?, ?, ?, ?, ?)";

  db.query(sql, [tenMatHang, soLuongTon, donGia, image_url, moTa], (err, result) => {
    if (err) {
      console.error("SQL ERROR:", err);
      return res.status(500).json({ msg: "Lỗi thêm sản phẩm", error: err.message });
    }

    res.json({ msg: "Thêm thành công", id: result.insertId });
  });
});

// ==========================
// Cập nhật sản phẩm
// ==========================
router.put("/:id", (req, res) => {
  const { tenMatHang, soLuongTon, donGia, image_url, moTa } = req.body;

  // ❌ Bản cũ bị sai dấu backtick → gây lỗi SQL
  // ❌ UPDATE mathang SET tenMatHang`=?, soLuongTon`=?, ...

  // ✅ Bản mới chuẩn MySQL
  const sql = `
    UPDATE mathang 
    SET tenMatHang = ?, 
        soLuongTon = ?, 
        donGia = ?, 
        image_url = ?, 
        moTa = ?
    WHERE id = ? AND is_deleted = 0
  `;

  db.query(sql, [tenMatHang, soLuongTon, donGia, image_url, moTa, req.params.id], (err, result) => {
    if (err) {
      console.error("SQL ERROR:", err);
      return res.status(500).json({ msg: "Lỗi cập nhật sản phẩm", error: err.message });
    }
    res.json({ msg: "Cập nhật thành công" });
  });
});

// ==========================
// Xóa  sản phẩm
// ==========================
router.delete("/:id", (req, res) => {
  const sql = "DELETE FROM mathang WHERE id=?";

  db.query(sql, [req.params.id], (err, result) => {
    if (err) {
      console.error("SQL ERROR:", err);
      return res.status(500).json({ msg: "Lỗi xóa sản phẩm", error: err.message });
    }
    res.json({ msg: "Xóa thành công (đã xóa khỏi database)" });
  });
});

module.exports = router;
