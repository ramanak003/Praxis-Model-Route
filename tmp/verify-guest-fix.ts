import { config } from "dotenv";
import { createGuestUser } from "../lib/db/queries";

config({ path: ".env.local" });

async function verify() {
  console.log("Verifying guest user creation...");
  try {
    const result = await createGuestUser();
    console.log("✅ Success! Guest user created:", result);
    process.exit(0);
  } catch (err: any) {
    console.error("❌ Failed to create guest user:");
    if (err.message) console.error("Message:", err.message);
    if (err.stack) console.error("Stack:", err.stack);
    process.exit(1);
  }
}

verify();
