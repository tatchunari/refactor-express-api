import productRepository from "../repositories/productRepository.js";

const productService = {
  // ดึงสินค้าทั้งหมด พร้อม filter ด้วย name หรือ category
  async getAllProducts(name, category) {
    const query = {};

    if (name) {
      // ค้นหาด้วย partial match ของชื่อ (case-insensitive)
      query.name = { $regex: name, $options: "i" };
    }

    if (category) {
      query.category = category;
    }

    return await productRepository.findAll(query);
  },

  // ดึงสินค้าตาม id
  async getProductById(id) {
    return await productRepository.findById(id);
  },

  // สร้างสินค้าใหม่
  async createProduct(productData) {
    // เพิ่ม field created_at และ modified_at
    const now = new Date();
    const newProduct = {
      ...productData,
      created_at: now,
      modified_at: now,
    };

    // ตัวอย่าง business logic: price ต้องไม่ติดลบ
    if (newProduct.price < 0) {
      throw new Error("Price cannot be negative");
    }

    return await productRepository.create(newProduct);
  },

  // อัพเดตสินค้า
  async updateProduct(id, productData) {
    // เพิ่ม field modified_at
    const updatedProduct = {
      ...productData,
      modified_at: new Date(),
    };

    // ตัวอย่าง business logic: price ต้องไม่ติดลบ
    if (updatedProduct.price !== undefined && updatedProduct.price < 0) {
      throw new Error("Price cannot be negative");
    }

    return await productRepository.update(id, updatedProduct);
  },

  // ลบสินค้า
  async deleteProduct(id) {
    return await productRepository.delete(id);
  },
};

export default productService;