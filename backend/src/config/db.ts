import dns from "dns";
import mongoose from "mongoose";

// Fixes "querySrv ECONNREFUSED" when your router/ISP blocks SRV DNS lookups.
// Node will use Google and Cloudflare DNS instead. Safe to remove once the
// error no longer happens on your network.
dns.setServers(["8.8.8.8", "1.1.1.1"]);

export async function connectDB(): Promise<void> {
  const uri = process.env.MONGO_URI;
  if (!uri) throw new Error("MONGO_URI is not set in .env");
  await mongoose.connect(uri);
  console.log("MongoDB connected");
}