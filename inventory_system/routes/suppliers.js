const express = require("express");
const router = express.Router();

router.post("/", (req, res) => {
  const { supplier_name, email, phone } = req.body;

  req.db.query(
    "INSERT INTO suppliers (supplier_name, email, phone) VALUES (?, ?, ?)",
    [supplier_name, email, phone],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Supplier added" });
    }
  );
});

router.get("/", (req, res) => {
  req.db.query("SELECT * FROM suppliers", (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
});

router.put("/:id", (req, res) => {
  const { supplier_name, phone } = req.body;

  const sql = `
    UPDATE suppliers
    SET supplier_name = ?, phone = ?
    WHERE supplier_id = ?
  `;

  req.db.query(
    sql,
    [supplier_name, phone, req.params.id],
    (err, result) => {
      if (err) return res.status(500).json(err);
      if (result.affectedRows === 0)
        return res.status(404).json({ message: "Supplier not found" });

      res.json({ message: "Supplier updated" });
    }
  );
});

router.delete("/:id", (req, res) => {
  const sql = `DELETE FROM suppliers WHERE supplier_id = ?`;

  req.db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json(err);
    if (result.affectedRows === 0)
      return res.status(404).json({ message: "Supplier not found" });

    res.json({ message: "Supplier deleted" });
  });
});

module.exports = router;