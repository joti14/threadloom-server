import type { Request, Response } from "express";
import { Order } from "../models/Order";
import { AppError } from "../utils/AppError";
import { createOrderSchema } from "../validators/order.validator";
import type { AuthedRequest } from "../middleware/requireAuth";

export async function createOrder(req: Request, res: Response) {
  const { userId } = req as AuthedRequest;
  const data = createOrderSchema.parse(req.body);

  const subtotal = data.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const order = await Order.create({
    ownerId: userId,
    items: data.items,
    subtotal,
  });

  res.status(201).json({ order });
}

export async function getOrderById(req: Request, res: Response) {
  const { userId } = req as AuthedRequest;
  const order = await Order.findById(req.params.id);
  if (!order) throw new AppError("Order not found", 404);
  if (order.ownerId !== userId) {
    throw new AppError("Not authorized to view this order", 403);
  }
  res.json({ order });
}
