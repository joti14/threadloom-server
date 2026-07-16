import { env } from "../src/config/env";
import type { Request, Response } from "express";
import type { Express } from "express";
import { connectDB } from "../src/config/db";
import { initAuth } from "../src/lib/auth";
import { createApp } from "../src/app";

let appInstance: Express | null = null;
let initPromise: Promise<Express> | null = null;

async function initApp(): Promise<Express> {
  if (appInstance) return appInstance;
  if (initPromise) return initPromise;

  initPromise = (async () => {
    await connectDB();
    await initAuth();
    appInstance = createApp();
    return appInstance;
  })();

  return initPromise as Promise<Express>;
}

// Kick off initialization immediately on module load (warm-up)
initApp().catch(console.error);

const handler = async (req: Request, res: Response) => {
  try {
    const app = await initApp();
    app(req, res);
  } catch (err) {
    console.error("Failed to initialize application:", err);
    res.status(503).json({ error: "Service temporarily unavailable. Please retry." });
  }
};

export default handler;
