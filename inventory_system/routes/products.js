const express = require("express");
const router = express.Router();

router.post("/", (req, res) => {
  const { product_name, category, price, expiry_date, supplier_id } = req.body;

  const sql = `
    INSERT INTO products (product_name, category, price, expiry_date, supplier_id)
    VALUES (?, ?, ?, ?, ?)
  `;

  req.db.query(
    sql,
    [product_name, category, price, expiry_date || null, supplier_id || null],
    err => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Product added" });
    }
  );
});

router.get("/", (req, res) => {
  const sql = `
    SELECT 
      p.product_id,
      p.product_name,
      p.category,
      p.price,
      DATE_FORMAT(p.expiry_date, '%Y-%m-%d') AS expiry_date,
      p.supplier_id,
      s.supplier_name
    FROM products p
    LEFT JOIN suppliers s ON p.supplier_id = s.supplier_id
  `;

  req.db.query(sql, (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

router.put("/:id", (req, res) => {
  const { product_name, category, price, expiry_date, supplier_id } = req.body;

  const sql = `
    UPDATE products
    SET product_name = ?, category = ?, price = ?, expiry_date = ?, supplier_id = ?
    WHERE product_id = ?
  `;

  req.db.query(
    sql,
    [product_name, category, price, expiry_date || null, supplier_id || null, req.params.id],
    err => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Product updated" });
    }
  );
});

router.delete("/:id", (req, res) => {
  req.db.query(
    "DELETE FROM products WHERE product_id = ?",
    [req.params.id],
    err => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Product deleted" });
    }
  );
});

module.exports = router;