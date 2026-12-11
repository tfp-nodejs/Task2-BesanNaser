import { Router } from "express";
import {
  getAllProducts,
  getProductById,
} from "../controllers/productController.js";
import { validateProductId } from "../middlewares/validateProductId.js";

const router = Router();

router.get("/", getAllProducts);
router.get("/:id", validateProductId, getProductById);

export default router;