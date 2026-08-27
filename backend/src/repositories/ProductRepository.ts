import { IProduct, IProductListResponse } from "../types/product.types";
import Product from "../models/Product";

class ProductRepository {
  async getAllProducts(
    limit?: number,
    skip?: number,
    sortBy?: string,
    order?: "asc" | "desc",
  ): Promise<IProductListResponse> {
    const products = await Product.find()
      .skip(skip || 0)
      .limit(limit || 20)
      .sort(sortBy ? { [sortBy]: order === "asc" ? 1 : -1 } : {});
    const total = await Product.countDocuments();
    return { products, total, skip: skip || 0, limit: limit || 20 };
  }

  async getProductById(id: string): Promise<IProduct | null> {
    const product = await Product.findById(id);
    return product;
  }

  async getProductCategories(): Promise<string[]> {
    const categories = await Product.distinct("category");
    return categories;
  }

  async getSearchedProduct(q: string): Promise<IProductListResponse> {
    const products = await Product.find({
      title: { $regex: q, $options: "i" }, // case insensitive
    });
    const total = await Product.countDocuments({
      title: { $regex: q, $options: "i" },
    });
    return { products, total, skip: 0, limit: products.length };
  }

  async getFilteredProduct(category: string): Promise<IProductListResponse> {
    const products = await Product.find({ category });
    const total = await Product.countDocuments({ category });
    return { products, total, skip: 0, limit: products.length };
  }

  async addProduct(product: Omit<IProduct, "_id">): Promise<IProduct> {
    const newProduct = await Product.create(product);
    return newProduct;
  }
}

export default ProductRepository;
