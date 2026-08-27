import express from "express";
import cors from "cors";
import productRoutes from "./routes/ProductRoutes";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/products", productRoutes);

export default app;
