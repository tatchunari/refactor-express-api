import { db } from "../utils/db.js";
import { ObjectId } from "mongodb";

const collect = db.collection("products");


const productRepository = {
  async findAll(query = {}) {
    return await db.collection("products").find(query).toArray();
  },

  async findById(id) {
    return await db.collection("products").findOne({ _id: new ObjectId(id) });
  },

  async create(productData) {
    const result = await db.collection("products").insertOne(productData);
    return { ...productData, _id: result.insertedId };
  },

  async update(id, productData) {
    const result = await db.collection("products").updateOne(
      { _id: new ObjectId(id) },
      { $set: productData }
    );
    return result;
  },

  async delete(id) {
    const result = await db.collection("products").deleteOne({
      _id: new ObjectId(id),
    });
    return result;
  },
};

export default productRepository;