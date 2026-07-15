import { Schema, model, type InferSchemaType, type Model } from "mongoose";

const orderItemSchema = new Schema(
  {
    product: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    // Snapshotted at order time: the product's own price/title could change later.
    title: { type: String, required: true },
    image: { type: String, required: true },
    price: { type: Number, required: true, min: 0 },
    quantity: { type: Number, required: true, min: 1 },
    size: { type: String },
    color: { type: String },
  },
  { _id: false }
);

const orderSchema = new Schema(
  {
    ownerId: { type: String, required: true, index: true },
    items: {
      type: [orderItemSchema],
      required: true,
      validate: {
        validator: (items: unknown[]) => items.length > 0,
        message: "An order must contain at least one item",
      },
    },
    subtotal: { type: Number, required: true, min: 0 },
    status: { type: String, enum: ["placed"], default: "placed" },
  },
  { timestamps: true }
);

export type OrderDocument = InferSchemaType<typeof orderSchema>;

export const Order: Model<OrderDocument> = model<OrderDocument>(
  "Order",
  orderSchema
);
