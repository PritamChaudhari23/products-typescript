import { Router } from "express";
import ProductController from "../controllers/ProductController";

const controller = new ProductController();

const router = Router();

/**
 * @openapi
 * /products:
 *   get:
 *     tags: [Products]
 *     summary: Get products
 *     parameters:
 *       - { in: query, name: limit, schema: { type: integer } }
 *       - { in: query, name: skip, schema: { type: integer } }
 *       - { in: query, name: sortBy, schema: { type: string } }
 *       - { in: query, name: order, schema: { type: string, enum: [asc, desc] } }
 *     responses:
 *       200:
 *         description: Products retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ProductList'
 *       500:
 *         description: Internal server error
 */
router.get("/", controller.getAllProducts.bind(controller));

/**
 * @openapi
 * /products/category-list:
 *   get:
 *     tags: [Products]
 *     summary: Get product categories
 *     responses:
 *       200:
 *         description: Categories retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: string
 *       500:
 *         description: Internal server error
 */
router.get("/category-list", controller.getProductCategories.bind(controller));

/**
 * @openapi
 * /products/search:
 *   get:
 *     tags: [Products]
 *     summary: Search products
 *     parameters:
 *       - { in: query, name: q, required: true, schema: { type: string } }
 *     responses:
 *       200:
 *         description: Matching products retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ProductList'
 *       500:
 *         description: Internal server error
 */
router.get("/search", controller.getSearchedProduct.bind(controller));

/**
 * @openapi
 * /products/category/{category}:
 *   get:
 *     tags: [Products]
 *     summary: Get products by category
 *     parameters:
 *       - { in: path, name: category, required: true, schema: { type: string } }
 *     responses:
 *       200:
 *         description: Products retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ProductList'
 *       500:
 *         description: Internal server error
 */
router.get(
  "/category/:category",
  controller.getFilteredProduct.bind(controller),
);

/**
 * @openapi
 * /products/{id}:
 *   get:
 *     tags: [Products]
 *     summary: Get a product by ID
 *     parameters:
 *       - { in: path, name: id, required: true, schema: { type: string } }
 *     responses:
 *       200:
 *         description: Product retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       404:
 *         description: Product not found
 *       500:
 *         description: Internal server error
 */
router.get("/:id", controller.getProductById.bind(controller));

/**
 * @openapi
 * /products/add:
 *   post:
 *     tags: [Products]
 *     summary: Add a product
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ProductInput'
 *     responses:
 *       201:
 *         description: Product created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       400:
 *         description: Validation error
 *       500:
 *         description: Internal server error
 */
router.post("/add", controller.addProduct.bind(controller));

export default router;
