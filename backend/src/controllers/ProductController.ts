import { Request, Response } from "express";
import ProductService from "../services/ProductService";
import { IProduct } from "../types/product.types";

class ProductController {
  private service: ProductService;

  constructor() {
    this.service = new ProductService();
  }

  async getAllProducts(req: Request, res: Response): Promise<void> {
    try {
      const { limit, skip, sortBy, order } = req.query;
      const parsedLimit = limit ? parseInt(limit as string, 10) : undefined;
      const parsedSkip = skip ? parseInt(skip as string, 10) : undefined;
      const parsedSortBy = sortBy ? (sortBy as string) : undefined;
      const parsedOrder = order ? (order as "asc" | "desc") : undefined;

      const products = await this.service.getAllProducts(
        parsedLimit,
        parsedSkip,
        parsedSortBy,
        parsedOrder,
      );
      res.json(products);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  }

  async getProductById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const product = await this.service.getProductById(id as string);
      if (!product) {
        res.status(404).json({ message: "Product not found" });
        return;
      }
      res.json(product);
    } catch (error: any) {
      if (error.name === "CastError") {
        res.status(400).json({ message: "Invalid product ID" });
        return;
      }
      res.status(500).json({ message: "Internal server error" });
    }
  }

  async getProductCategories(req: Request, res: Response): Promise<void> {
    try {
      const categories = await this.service.getProductCategories();
      res.json(categories);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  }

  async getSearchedProduct(req: Request, res: Response): Promise<void> {
    try {
      const { q } = req.query;
      const products = await this.service.getSearchedProduct(q as string);
      res.json(products);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  }

  async getFilteredProduct(req: Request, res: Response): Promise<void> {
    try {
      const { category } = req.params;
      const products = await this.service.getFilteredProduct(
        category as string,
      );
      res.json(products);
    } catch (error) {
      res.status(500).json({ message: "Internal server error" });
    }
  }

  async addProduct(req: Request, res: Response): Promise<void> {
    try {
      const productData = req.body as Omit<IProduct, "_id">;
      const newProduct = await this.service.addProduct(productData);
      res.status(201).json(newProduct);
    } catch (error: any) {
      if (error.name === "ValidationError") {
        res.status(400).json({ message: error.message });
        return;
      }
      res.status(500).json({ message: "Internal server error" });
    }
  }
}

export default ProductController;
