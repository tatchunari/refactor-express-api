// routes/productRoutes.js
import { Router } from "express";
import * as ProductValidate from "../middlewares/productValidation.js";
import productController from "../controllers/productController.js";

const productRouter = Router();

// GET /products?keywords=&category=
productRouter.get("/", productController.getAllProducts);

// GET /products/:id
productRouter.get("/:id", productController.getProductById);

// POST /products
// ใช้ middleware validateProduct ก่อนเรียก controller
productRouter.post("/", ProductValidate.validateProduct, productController.createProduct);

// PUT /products/:id
// ใช้ middleware validateProduct ก่อนเรียก controller
productRouter.put("/:id", ProductValidate.validateProduct, productController.updateProduct);

// DELETE /products/:id
productRouter.delete("/:id", productController.deleteProduct);

export default productRouter;
