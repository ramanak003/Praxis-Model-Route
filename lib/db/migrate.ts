import { config } from "dotenv";
import { drizzle } from "drizzle-orm/neon-http";
import { migrate } from "drizzle-orm/neon-http/migrator";
import { neon } from "@neondatabase/serverless";

config({ path: ".env.local" });

const runMigrate = async () => {
  const url = process.env.DATABASE_URL;
  if (!url) {
    console.error("❌ DATABASE_URL missing from .env.local");
    process.exit(1);
  }

  console.log("⏳ Connecting to Neon HTTP API...");
  const db = drizzle(neon(url));

  try {
    console.log("⏳ Running migrations...");
    const start = Date.now();
    await migrate(db, { migrationsFolder: "./lib/db/migrations" });
    console.log(`✅ Migrations completed in ${Date.now() - start}ms`);
    process.exit(0);
  } catch (err) {
    console.error("❌ Migration failed:");
    console.error(err);
    process.exit(1);
  }
};

runMigrate();
