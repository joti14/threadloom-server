import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env";
import routes from "./routes";
import { notFound, errorHandler } from "./middleware/errorHandler";

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: env.CLIENT_ORIGIN, credentials: true }));

  // Better Auth needs the raw request body, so its handler must be mounted
  // before express.json() runs.
  // Dynamically import better-auth (ESM) to avoid CommonJS require() crashes
  app.all("/api/auth/*splat", async (req, res) => {
    const { toNodeHandler } = await import("better-auth/node");
    const { getAuth } = await import("./lib/auth.js");
    return toNodeHandler(getAuth())(req, res);
  });

  app.use(express.json());
  app.use(morgan(env.NODE_ENV === "development" ? "dev" : "combined"));

  app.use("/api", routes);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
