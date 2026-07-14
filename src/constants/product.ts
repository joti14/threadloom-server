export const PRODUCT_CATEGORIES = [
  "men",
  "women",
  "kids",
  "footwear",
  "accessories",
] as const;

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];
