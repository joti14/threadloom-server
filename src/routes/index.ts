import { Router } from "express";
import healthRouter from "./health.route";
import productRouter from "./product.route";
import orderRouter from "./order.route";

const router = Router();

router.use("/health", healthRouter);
router.use("/products", productRouter);
router.use("/orders", orderRouter);

export default router;
