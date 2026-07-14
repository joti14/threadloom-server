import { z } from "zod";
import { PRODUCT_CATEGORIES } from "../constants/product";

export const createProductSchema = z.object({
  title: z.string().min(1),
  brand: z.string().min(1),
  shortDescription: z.string().min(1),
  description: z.string().min(1),
  category: z.enum(PRODUCT_CATEGORIES),
  subCategory: z.string().optional(),
  price: z.coerce.number().positive(),
  stock: z.coerce.number().int().min(0).default(0),
  sizes: z.array(z.string()).default([]),
  colors: z.array(z.string()).default([]),
  images: z.array(z.string().url()).min(1),
});

// Not createProductSchema.partial(): that would keep the base schema's
// .default() values and clobber existing fields (e.g. an update with only
// { price } would reset stock/sizes/colors back to their defaults).
export const updateProductSchema = z.object({
  title: z.string().min(1).optional(),
  brand: z.string().min(1).optional(),
  shortDescription: z.string().min(1).optional(),
  description: z.string().min(1).optional(),
  category: z.enum(PRODUCT_CATEGORIES).optional(),
  subCategory: z.string().optional(),
  price: z.coerce.number().positive().optional(),
  stock: z.coerce.number().int().min(0).optional(),
  sizes: z.array(z.string()).optional(),
  colors: z.array(z.string()).optional(),
  images: z.array(z.string().url()).min(1).optional(),
});

export const listProductQuerySchema = z.object({
  category: z.enum(PRODUCT_CATEGORIES).optional(),
  minPrice: z.coerce.number().nonnegative().optional(),
  maxPrice: z.coerce.number().nonnegative().optional(),
  minRating: z.coerce.number().min(0).max(5).optional(),
  search: z.string().optional(),
  sort: z.enum(["newest", "price_asc", "price_desc", "rating"]).default("newest"),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(12),
});
