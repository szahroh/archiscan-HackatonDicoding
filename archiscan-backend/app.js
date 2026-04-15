const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));
const db = require("./config/db");

const scanRoutes = require("./routes/scanRoutes");
app.use("/api/scan", scanRoutes);

app.listen(5000, () => {
  console.log("Server jalan di http://localhost:5000");
});