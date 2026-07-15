import type { Request, Response } from "express";
import { Product } from "../models/Product";
import { AppError } from "../utils/AppError";
import { slugify } from "../utils/slugify";
import { findProductByIdOrSlug } from "../utils/findProductByIdOrSlug";
import {
  createProductSchema,
  updateProductSchema,
  listProductQuerySchema,
} from "../validators/product.validator";
import type { AuthedRequest } from "../middleware/requireAuth";

async function generateUniqueSlug(title: string): Promise<string> {
  const base = slugify(title);
  let slug = base;
  let suffix = 1;
  while (await Product.exists({ slug })) {
    slug = `${base}-${suffix++}`;
  }
  return slug;
}

export async function listProducts(req: Request, res: Response) {
  const query = listProductQuerySchema.parse(req.query);
  const filter: Record<string, unknown> = {};

  if (query.category) filter.category = query.category;
  if (query.minPrice !== undefined || query.maxPrice !== undefined) {
    filter.price = {
      ...(query.minPrice !== undefined ? { $gte: query.minPrice } : {}),
      ...(query.maxPrice !== undefined ? { $lte: query.maxPrice } : {}),
    };
  }
  if (query.minRating !== undefined) filter.rating = { $gte: query.minRating };
  if (query.search) filter.$text = { $search: query.search };

  const sortMap = {
    newest: { createdAt: -1 },
    price_asc: { price: 1 },
    price_desc: { price: -1 },
    rating: { rating: -1 },
  } as const;

  const skip = (query.page - 1) * query.limit;

  const [items, total] = await Promise.all([
    Product.find(filter).sort(sortMap[query.sort]).skip(skip).limit(query.limit),
    Product.countDocuments(filter),
  ]);

  res.json({
    items,
    page: query.page,
    limit: query.limit,
    total,
    totalPages: Math.ceil(total / query.limit),
  });
}

export async function getMyProducts(req: Request, res: Response) {
  const { userId } = req as AuthedRequest;
  const items = await Product.find({ ownerId: userId }).sort({ createdAt: -1 });
  res.json({ items });
}

export async function getProductById(req: Request, res: Response) {
  const product = await findProductByIdOrSlug(req.params.id);
  if (!product) throw new AppError("Product not found", 404);

  const related = await Product.find({
    category: product.category,
    _id: { $ne: product._id },
  }).limit(4);

  res.json({ product, related });
}

export async function createProduct(req: Request, res: Response) {
  const { userId } = req as AuthedRequest;
  const data = createProductSchema.parse(req.body);
  const slug = await generateUniqueSlug(data.title);

  const product = await Product.create({ ...data, slug, ownerId: userId });
  res.status(201).json({ product });
}

export async function updateProduct(req: Request, res: Response) {
  const { userId } = req as AuthedRequest;
  const product = await Product.findById(req.params.id);
  if (!product) throw new AppError("Product not found", 404);
  if (product.ownerId !== userId) {
    throw new AppError("Not authorized to edit this product", 403);
  }

  const data = updateProductSchema.parse(req.body);
  Object.assign(product, data);
  await product.save();

  res.json({ product });
}

export async function deleteProduct(req: Request, res: Response) {
  const { userId } = req as AuthedRequest;
  const product = await Product.findById(req.params.id);
  if (!product) throw new AppError("Product not found", 404);
  if (product.ownerId !== userId) {
    throw new AppError("Not authorized to delete this product", 403);
  }

  await product.deleteOne();
  res.status(204).send();
}
