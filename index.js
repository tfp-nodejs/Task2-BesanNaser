import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

// ---------- Data ----------
const products = [
  { id: 1, name: "iPhone 15", price: 999, category: "electronics" },
  { id: 2, name: "Laptop Dell XPS", price: 1400, category: "electronics" },
  { id: 3, name: "Running Shoes", price: 120, category: "fashion" },
  { id: 4, name: "Coffee Maker", price: 85, category: "home" },
  { id: 5, name: "JavaScript Book", price: 35, category: "books" },
  { id: 6, name: "Wireless Headphones", price: 199, category: "electronics" },
];

// ---------- Middleware ----------

// Logs the HTTP method and URL of every request
const logger = (req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
};

// Validates that :id is a positive integer
const validateProductId = (req, res, next) => {
  const { id } = req.params;

  if (!/^\d+$/.test(id) || Number(id) <= 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid product ID. ID must be a positive integer.",
    });
  }

  req.productId = Number(id);
  next();
};

app.use(logger);

// ---------- Routes ----------

// GET /products
// GET /products?category=electronics
app.get("/products", (req, res) => {
  const { category } = req.query;

  if (category) {
    const filtered = products.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase()
    );
    return res.status(200).json({
      success: true,
      count: filtered.length,
      data: filtered,
    });
  }

  res.status(200).json({
    success: true,
    count: products.length,
    data: products,
  });
});

// GET /products/:id
app.get("/products/:id", validateProductId, (req, res) => {
  const product = products.find((p) => p.id === req.productId);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: `Product with id ${req.productId} not found.`,
    });
  }

  res.status(200).json({ success: true, data: product });
});

// 404 for unknown routes (JSON)
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found." });
});

// ---------- Server ----------
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});