import { env } from "../config/env";
import { getMongoDb } from "../config/db";

// Use 'any' type for auth instance to avoid complex dynamic type extraction for now
type AuthInstance = any;

let authInstance: AuthInstance | null = null;

async function buildAuth() {
  const googleEnabled = !!env.GOOGLE_CLIENT_ID && !!env.GOOGLE_CLIENT_SECRET;

  // Dynamically import better-auth ESM modules
  const { betterAuth } = await import("better-auth");
  const { mongodbAdapter } = await import("better-auth/adapters/mongodb");

  return betterAuth({
    database: mongodbAdapter(getMongoDb()),
    secret: env.BETTER_AUTH_SECRET,
    baseURL: env.BETTER_AUTH_URL,
    // Trust the frontend origin so it can initiate auth and receive callbacks.
    trustedOrigins: [env.CLIENT_ORIGIN, env.BETTER_AUTH_URL],
    emailAndPassword: {
      enabled: true,
    },
    advanced: {
      cookiePrefix: "threadloom",
      defaultCookieAttributes: {
        sameSite: "none",
        secure: true,
        httpOnly: true,
        path: "/", // Send cookies on ALL paths, including /api/auth/callback/*
      },
    },
    socialProviders: googleEnabled
      ? {
          google: {
            clientId: env.GOOGLE_CLIENT_ID as string,
            clientSecret: env.GOOGLE_CLIENT_SECRET as string,
          },
        }
      : undefined,
  });
}

/**
 * Must be called once, after connectDB() has resolved.
 * Now asynchronous to support dynamic imports.
 */
export async function initAuth(): Promise<AuthInstance> {
  if (!authInstance) {
    authInstance = await buildAuth();
  }
  return authInstance;
}

export function getAuth(): AuthInstance {
  if (!authInstance) {
    throw new Error("Auth not initialized yet — call initAuth() after connectDB()");
  }
  return authInstance;
}
