const express = require("express");
const cors = require("cors"); 
require("dotenv").config(); 

const app = express(); 

const productRoutes = require("./routes/productRoutes"); // استيراد راوتر المنتجات

// Middlewares
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.json({ message: "E-commerce API is running 🚀" });
});

// استخدام راوتر المنتجات
app.use("/api/products", productRoutes); 

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
