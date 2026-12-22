import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import productRoutes from "./routes/ProductRoutes";
import swaggerSpec from "./config/swagger";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Open this URL in a browser to view the generated OpenAPI JSON. Copy its contents into an openapi.json file when an API tool requires a JSON import.
app.get("/openapi.json", (_req, res) => {
  res.json(swaggerSpec);
});

app.use("/products", productRoutes);

export default app;
