const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Rdbms@25",
  database: "inventorydb"
});

db.connect(err => {
  if (err) {
    console.error("MySQL connection failed:", err);
  } else {
    console.log("MySQL connected");
  }
});

app.use((req, res, next) => {
  req.db = db;
  next();
});

app.use("/products", require("./routes/products"));
app.use("/suppliers", require("./routes/suppliers"));
app.use("/inventory", require("./routes/inventory"));
app.use("/transactions", require("./routes/transactions"));

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
