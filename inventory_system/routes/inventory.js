const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  const sql = `
    SELECT
      p.product_name,
      s.supplier_name,
      i.quantity,
      DATE_FORMAT(p.expiry_date, '%Y-%m-%d') AS expiry_date,
      p.price,
      i.quantity * p.price AS total_value
    FROM inventory i
    JOIN products p ON i.product_id = p.product_id
    LEFT JOIN suppliers s ON i.supplier_id = s.supplier_id
  `;

  req.db.query(sql, (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

module.exports = router;