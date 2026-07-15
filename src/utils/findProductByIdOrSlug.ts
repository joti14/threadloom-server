import mongoose from "mongoose";
import { Product } from "../models/Product";

/** Product detail links use the slug, not the Mongo id, so accept either. */
export function findProductByIdOrSlug(idParam: string | string[]) {
  const id = Array.isArray(idParam) ? idParam[0] : idParam;
  const isObjectId = mongoose.Types.ObjectId.isValid(id);
  return Product.findOne(isObjectId ? { _id: id } : { slug: id });
}
