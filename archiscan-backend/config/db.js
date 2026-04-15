const mysql = require("mysql2");

// buat koneksi
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", // kosong kalau XAMPP default
  database: "archiscan",
});

// connect ke database
db.connect((err) => {
  if (err) {
    console.error("Koneksi gagal:", err);
  } else {
    console.log("MySQL Connected!");
  }
});

module.exports = db;