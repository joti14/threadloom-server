import { Schema, model, type InferSchemaType, type Model } from "mongoose";
import { PRODUCT_CATEGORIES } from "../constants/product";

const productSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    brand: { type: String, required: true, trim: true },
    shortDescription: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    category: { type: String, required: true, enum: PRODUCT_CATEGORIES },
    subCategory: { type: String, trim: true },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, required: true, min: 0, default: 0 },
    sizes: { type: [String], default: [] },
    colors: { type: [String], default: [] },
    images: {
      type: [String],
      required: true,
      validate: {
        validator: (images: string[]) => images.length > 0,
        message: "At least one image is required",
      },
    },
    rating: { type: Number, default: 0, min: 0, max: 5 },
    ratingCount: { type: Number, default: 0, min: 0 },
    // Better Auth owns the user collection via its own MongoDB adapter, so we
    // reference the owning user by id (string) rather than a Mongoose ref.
    ownerId: { type: String, required: true, index: true },
  },
  { timestamps: true }
);

productSchema.index({ title: "text", brand: "text", description: "text" });
productSchema.index({ category: 1, price: 1 });

export type ProductDocument = InferSchemaType<typeof productSchema>;

export const Product: Model<ProductDocument> = model<ProductDocument>(
  "Product",
  productSchema
);
