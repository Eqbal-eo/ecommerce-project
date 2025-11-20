const Product = require("../models/Product");

// GET /api/products
const getAllProducts = (req, res) => {
  const products = Product.getAllProducts();
  res.json(products);
};

// GET /api/products/:id
const getProductById = (req, res) => {
  const id = parseInt(req.params.id, 10); // نقرأ :id من الرابط

  const product = Product.getProductById(id);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
};

// POST /api/products
const createProduct = (req, res) => {
  const { name, price } = req.body; // نقرأ البيانات من جسم الطلب (body)

  // تحقق بسيط من الإدخال
  if (!name || price == null) {
    return res.status(400).json({ message: "Name and price are required" });
  }

  const newProduct = Product.createProduct({ name, price });

  res.status(201).json(newProduct);
};

// PUT /api/products/:id
const updateProduct = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const { name, price } = req.body;

  const updated = Product.updateProduct(id, { name, price });
  if (!updated) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(updated);
};

// DELETE /api/products/:id
const deleteProduct = (req, res) => {
  const id = parseInt(req.params.id, 10);

  const deleted = Product.deleteProduct(id);
  if (!deleted) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json({ message: "Product deleted successfully", deleted });
};

// نحدّث التصدير:
module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
