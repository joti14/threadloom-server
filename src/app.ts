import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { toNodeHandler } from "better-auth/node";
import { env } from "./config/env";
import { getAuth } from "./lib/auth";
import routes from "./routes";
import { notFound, errorHandler } from "./middleware/errorHandler";

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: env.CLIENT_ORIGIN, credentials: true }));

  // Better Auth needs the raw request body, so its handler must be mounted
  // before express.json() runs.
  app.all("/api/auth/*splat", toNodeHandler(getAuth()));

  app.use(express.json());
  app.use(morgan(env.NODE_ENV === "development" ? "dev" : "combined"));

  app.use("/api", routes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
