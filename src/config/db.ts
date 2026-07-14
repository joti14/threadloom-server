import mongoose from "mongoose";
import { MongoClient, type Db } from "mongodb";
import { env } from "./env";

let mongoClient: MongoClient | null = null;

export async function connectDB(): Promise<void> {
  await mongoose.connect(env.MONGODB_URI);

  mongoClient = new MongoClient(env.MONGODB_URI);
  await mongoClient.connect();

  console.log("MongoDB connected");
}

/** Native driver Db handle, needed by Better Auth's MongoDB adapter (Task 6). */
export function getMongoDb(): Db {
  if (!mongoClient) {
    throw new Error("MongoDB not connected yet — call connectDB() first");
  }
  return mongoClient.db();
}
