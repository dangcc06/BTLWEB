var express = require("express");
var router = express.Router();
var db = require("../db");

// 🔥 API lấy top sản phẩm bán chạy
router.get("/admin/top-products", (req, res) => {
  const sql = `
    SELECT 
      m.id,
      m.tenMatHang,
      m.image_url,
      SUM(oi.quantity) AS total_sold,
      SUM(oi.quantity * oi.price) AS total_revenue
    FROM order_items oi
    JOIN mathang m ON oi.product_id = m.id
    GROUP BY m.id, m.tenMatHang, m.image_url
    ORDER BY total_sold DESC
    LIMIT 10;
  `;

  db.query(sql, (err, items) => {
    if (err) {
      console.error("TOP PRODUCT SQL ERROR:", err);
      return res.status(500).json({ msg: "Lỗi server!", err });
    }
    res.json({ msg: "OK", data: items });
  });
});

module.exports = router;
