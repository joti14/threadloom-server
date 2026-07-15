import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth";
import { asyncHandler } from "../utils/asyncHandler";
import { createOrder, getOrderById } from "../controllers/order.controller";

const router = Router();

router.post("/", requireAuth, asyncHandler(createOrder));
router.get("/:id", requireAuth, asyncHandler(getOrderById));

export default router;
