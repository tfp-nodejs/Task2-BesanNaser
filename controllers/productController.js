import { products } from "../data/products.js";

// GET /products
// GET /products?category=electronics
export const getAllProducts = (req, res) => {
  const { category } = req.query;

  const result = category
    ? products.filter(
        (p) => p.category.toLowerCase() === category.toLowerCase()
      )
    : products;

  res.status(200).json({
    success: true,
    count: result.length,
    data: result,
  });
};

// GET /products/:id
export const getProductById = (req, res) => {
  const product = products.find((p) => p.id === req.productId);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: `Product with id ${req.productId} not found.`,
    });
  }

  res.status(200).json({ success: true, data: product });
};