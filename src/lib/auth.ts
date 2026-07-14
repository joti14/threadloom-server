import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { env } from "../config/env";
import { getMongoDb } from "../config/db";

function buildAuth() {
  return betterAuth({
    database: mongodbAdapter(getMongoDb()),
    secret: env.BETTER_AUTH_SECRET,
    baseURL: env.BETTER_AUTH_URL,
    trustedOrigins: [env.CLIENT_ORIGIN],
    emailAndPassword: {
      enabled: true,
    },
  });
}

type AuthInstance = ReturnType<typeof buildAuth>;

let authInstance: AuthInstance | null = null;

/**
 * Must be called once, after connectDB() has resolved — the MongoDB adapter
 * needs a live native `Db` handle, which doesn't exist until the connection
 * is open.
 */
export function initAuth(): AuthInstance {
  authInstance = buildAuth();
  return authInstance;
}

export function getAuth(): AuthInstance {
  if (!authInstance) {
    throw new Error("Auth not initialized yet — call initAuth() after connectDB()");
  }
  return authInstance;
}
