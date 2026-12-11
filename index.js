import express from "express";
import productRoutes from "./routes/productRoutes.js";
import { logger } from "./middlewares/logger.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(logger);

// كل المسارات جوا productRoutes بتبدأ بـ /products
app.use("/products", productRoutes);

// 404 for unknown routes (JSON)
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found." });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});