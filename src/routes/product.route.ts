import { Router } from "express";
import { requireAuth } from "../middleware/requireAuth";
import { asyncHandler } from "../utils/asyncHandler";
import {
  listProducts,
  getMyProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/product.controller";
import { listReviews, createReview } from "../controllers/review.controller";

const router = Router();

router.get("/", asyncHandler(listProducts));
router.get("/mine", requireAuth, asyncHandler(getMyProducts));
router.get("/:id", asyncHandler(getProductById));
router.post("/", requireAuth, asyncHandler(createProduct));
router.put("/:id", requireAuth, asyncHandler(updateProduct));
router.delete("/:id", requireAuth, asyncHandler(deleteProduct));

router.get("/:id/reviews", asyncHandler(listReviews));
router.post("/:id/reviews", requireAuth, asyncHandler(createReview));

export default router;
