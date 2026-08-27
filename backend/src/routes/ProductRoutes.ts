import { Router } from "express";
import ProductController from "../controllers/ProductController";

const controller = new ProductController();

const router = Router();
router.get("/", controller.getAllProducts.bind(controller));
router.get("/category-list", controller.getProductCategories.bind(controller));
router.get("/search", controller.getSearchedProduct.bind(controller));
router.get(
  "/category/:category",
  controller.getFilteredProduct.bind(controller),
);
router.get("/:id", controller.getProductById.bind(controller));
router.post("/add", controller.addProduct.bind(controller));

export default router;
