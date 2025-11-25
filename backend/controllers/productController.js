const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

// GET /api/products
const getAllProducts = async (req, res) => {
  try {
    const products = await prisma.product.findMany();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Error retrieving products", error });
  }
};

// GET /api/products/:id
const getProductById = async (req, res) => {
  const id = parseInt(req.params.id);

  try {
    const product = await prisma.product.findUnique({
      where: { id }
    });

    if (!product) return res.status(404).json({ message: "Product not found" });

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Error retrieving product", error });
  }
};

// POST /api/products
const createProduct = async (req, res) => {
  const { name, price } = req.body;

  try {
    const newProduct = await prisma.product.create({
      data: { name, price }
    });

    res.status(201).json(newProduct);
  } catch (error) {
    res.status(500).json({ message: "Error creating product", error });
  }
};

// PUT /api/products/:id
const updateProduct = async (req, res) => {
  const id = parseInt(req.params.id);
  const { name, price } = req.body;

  try {
    const updated = await prisma.product.update({
      where: { id },
      data: { name, price }
    });

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: "Error updating product", error });
  }
};

// DELETE /api/products/:id
const deleteProduct = async (req, res) => {
  const id = parseInt(req.params.id);

  try {
    await prisma.product.delete({
      where: { id },
    });

    res.json({ message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting product", error });
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
