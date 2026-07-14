import { Router } from "express";
import healthRouter from "./health.route";
import productRouter from "./product.route";

const router = Router();

router.use("/health", healthRouter);
router.use("/products", productRouter);

export default router;
