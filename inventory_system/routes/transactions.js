const express = require("express");
const router = express.Router();

router.post("/", (req, res) => {
  const { product_id, transaction_type, quantity } = req.body;

  const insertTxn = `
    INSERT INTO transactions (product_id, transaction_type, quantity)
    VALUES (?, ?, ?)
  `;

  const syncInventory = `
    INSERT INTO inventory (product_id, supplier_id, quantity, last_updated)
    SELECT
      p.product_id,
      p.supplier_id,
      IFNULL(
        SUM(
          CASE
            WHEN t.transaction_type = 'purchase' THEN t.quantity
            WHEN t.transaction_type = 'sale' THEN -t.quantity
          END
        ), 0
      ),
      NOW()
    FROM products p
    LEFT JOIN transactions t ON p.product_id = t.product_id
    WHERE p.product_id = ?
    GROUP BY p.product_id
    ON DUPLICATE KEY UPDATE
      quantity = VALUES(quantity),
      supplier_id = VALUES(supplier_id),
      last_updated = NOW()
  `;

  req.db.query(insertTxn, [product_id, transaction_type, quantity], err => {
    if (err) return res.status(500).json(err);

    req.db.query(syncInventory, [product_id], err2 => {
      if (err2) return res.status(500).json(err2);
      res.json({ message: "Transaction recorded & inventory synced" });
    });
  });
});

router.get("/", (req, res) => {
  const sql = `
    SELECT 
      t.transaction_id,
      p.product_name,
      t.transaction_type,
      t.quantity,
      t.transaction_date
    FROM transactions t
    JOIN products p ON t.product_id = p.product_id
    ORDER BY t.transaction_date DESC
  `;
  req.db.query(sql, (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

module.exports = router;