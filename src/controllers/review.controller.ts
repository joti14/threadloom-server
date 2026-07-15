import type { Request, Response } from "express";
import { Review } from "../models/Review";
import { AppError } from "../utils/AppError";
import { findProductByIdOrSlug } from "../utils/findProductByIdOrSlug";
import { createReviewSchema } from "../validators/review.validator";
import type { AuthedRequest } from "../middleware/requireAuth";

export async function listReviews(req: Request, res: Response) {
  const product = await findProductByIdOrSlug(req.params.id);
  if (!product) throw new AppError("Product not found", 404);

  const items = await Review.find({ product: product._id }).sort({ createdAt: -1 });
  res.json({ items });
}

export async function createReview(req: Request, res: Response) {
  const { userId, userName } = req as AuthedRequest;
  const data = createReviewSchema.parse(req.body);

  const product = await findProductByIdOrSlug(req.params.id);
  if (!product) throw new AppError("Product not found", 404);

  let review;
  try {
    review = await Review.create({
      product: product._id,
      userId,
      userName,
      rating: data.rating,
      comment: data.comment,
    });
  } catch (err) {
    if (err && typeof err === "object" && "code" in err && err.code === 11000) {
      throw new AppError("You have already reviewed this product", 409);
    }
    throw err;
  }

  const [stats] = await Review.aggregate<{ avgRating: number; count: number }>([
    { $match: { product: product._id } },
    { $group: { _id: null, avgRating: { $avg: "$rating" }, count: { $sum: 1 } } },
  ]);

  product.rating = stats?.avgRating ?? 0;
  product.ratingCount = stats?.count ?? 0;
  await product.save();

  res.status(201).json({ review });
}
