import ProductRepository from "../repositories/ProductRepository";
import { IProduct, IProductListResponse } from "../types/product.types";

class ProductService {
  private repository: ProductRepository;

  constructor() {
    this.repository = new ProductRepository();
  }

  async getAllProducts(
    limit?: number,
    skip?: number,
    sortBy?: string,
    order?: "asc" | "desc",
  ): Promise<IProductListResponse> {
    return this.repository.getAllProducts(limit, skip, sortBy, order);
  }

  async getProductById(id: string): Promise<IProduct | null> {
    return this.repository.getProductById(id);
  }

  async getProductCategories(): Promise<string[]> {
    return this.repository.getProductCategories();
  }

  async getSearchedProduct(q: string): Promise<IProductListResponse> {
    return this.repository.getSearchedProduct(q);
  }

  async getFilteredProduct(category: string): Promise<IProductListResponse> {
    return this.repository.getFilteredProduct(category);
  }

  async addProduct(product: Omit<IProduct, "_id">): Promise<IProduct> {
    return this.repository.addProduct(product);
  }
}

export default ProductService;
