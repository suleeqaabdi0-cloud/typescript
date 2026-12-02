
import { Router } from "express";
import {
  getProducts,
  updateProduct,
} from "../Controllers/ProductControllers.js";

const router = Router();

router.get("/", getProducts);

router.put("/:id", updateProduct);

export default router;
