import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { connectDB } from "../config/db";
import Admin from "../models/Admin";

dotenv.config();

// Usage: npm run seed:admin -- <username> <password>
async function main() {
  const [username, password] = process.argv.slice(2);
  if (!username || !password || password.length < 8) {
    console.error("Usage: npm run seed:admin -- <username> <password (min 8 chars)>");
    process.exit(1);
  }

  await connectDB();
  const passwordHash = await bcrypt.hash(password, 12);
  await Admin.findOneAndUpdate(
    { username: username.trim().toLowerCase() },
    { username: username.trim().toLowerCase(), passwordHash },
    { upsert: true }
  );
  console.log(`Admin "${username}" is ready.`);
  await mongoose.disconnect();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
