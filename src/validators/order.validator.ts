import { z } from "zod";

export const createOrderSchema = z.object({
  items: z
    .array(
      z.object({
        product: z.string().min(1),
        title: z.string().min(1),
        image: z.string().min(1),
        price: z.number().nonnegative(),
        quantity: z.number().int().min(1),
        size: z.string().optional(),
        color: z.string().optional(),
      })
    )
    .min(1, "An order must contain at least one item"),
});
