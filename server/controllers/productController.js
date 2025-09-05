// controllers/productController.js
import productService from "../services/productService.js";

const productController = {
  getAllProducts: async (req, res) => {
    try {
      const { keywords, category } = req.query;
      const products = await productService.getAllProducts(keywords, category);
      res.json({ data: products });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },

  getProductById: async (req, res) => {
    try {
      const product = await productService.getProductById(req.params.id);
      if (!product) return res.status(404).json({ message: "Product not found" });
      res.json({ data: product });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },

  createProduct: async (req, res) => {
    try {
      const newProduct = await productService.createProduct(req.body);
      res.status(201).json({ data: newProduct });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },

  updateProduct: async (req, res) => {
    try {
      await productService.updateProduct(req.params.id, req.body);
      res.json({ message: "Product updated successfully" });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },

  deleteProduct: async (req, res) => {
    try {
      await productService.deleteProduct(req.params.id);
      res.json({ message: "Product deleted successfully" });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },
};

export default productController;
