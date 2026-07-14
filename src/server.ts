import { createApp } from "./app";
import { connectDB } from "./config/db";
import { env } from "./config/env";
import { initAuth } from "./lib/auth";

async function main() {
  await connectDB();
  initAuth();

  const app = createApp();
  app.listen(env.PORT, () => {
    console.log(`Threadloom API listening on http://localhost:${env.PORT}`);
  });
}

main().catch((err) => {
  console.error("Failed to start server", err);
  process.exit(1);
});
