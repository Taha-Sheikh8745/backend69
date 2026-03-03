import mongoose from "mongoose";
import dns from 'dns'
let cached = global.mongoose;
dns.setServers(["8.8.8.8", "8.8.4.4", "1.1.1.1"])
dns.setDefaultResultOrder("ipv4first")
if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

async function connectDB() {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose.connect(process.env.DATABASE).then((mongoose) => {
      return mongoose;
    });
  }

  cached.conn = await cached.promise;
  return cached.conn;
}

export default connectDB