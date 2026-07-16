import type { NextFunction, Request, Response } from "express";
import { getAuth } from "../lib/auth";
import { AppError } from "../utils/AppError";

export interface AuthedRequest extends Request {
  userId: string;
  userName: string;
}

export async function requireAuth(
  req: Request,
  _res: Response,
  next: NextFunction
) {
  try {
    const { fromNodeHeaders } = await import("better-auth/node");
    const session = await getAuth().api.getSession({
      headers: fromNodeHeaders(req.headers),
    });

    if (!session) {
      throw new AppError("Authentication required", 401);
    }

    (req as AuthedRequest).userId = session.user.id;
    (req as AuthedRequest).userName = session.user.name;
    next();
  } catch (err) {
    next(err instanceof AppError ? err : new AppError("Authentication required", 401));
  }
}
