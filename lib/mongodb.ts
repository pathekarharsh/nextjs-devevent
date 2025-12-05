import mongoose, { Connection } from "mongoose";

// MongoDB connection URI from environment variables
const MONGODB_URI: string | undefined = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error("Please define the MONGODB_URI environment variable inside .env");
}

/**
 * Global cache for the Mongoose connection.
 * Prevents creating multiple connections in development (hot reload).
 */
let cached = (global as typeof global & {
  mongooseConn?: Connection;
  mongoosePromise?: Promise<Connection>;
}).mongooseConn
  ? {
      conn: (global as typeof global & { mongooseConn?: Connection }).mongooseConn,
      promise: (global as typeof global & { mongoosePromise?: Promise<Connection> }).mongoosePromise,
    }
  : { conn: undefined as Connection | undefined, promise: undefined as Promise<Connection> | undefined };

/**
 * Connect to MongoDB using Mongoose, with connection caching.
 * @returns {Promise<Connection>} The Mongoose connection
 */
export async function connectToDatabase(): Promise<Connection> {
  if (cached.conn) return cached.conn;
  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI!).then((mongooseInstance) => {
      return mongooseInstance.connection;
    });
    (global as typeof global & { mongoosePromise?: Promise<Connection> }).mongoosePromise = cached.promise;
  }
  cached.conn = await cached.promise;
  (global as typeof global & { mongooseConn?: Connection }).mongooseConn = cached.conn;
  return cached.conn;
}

/**
 * Usage:
 * import { connectToDatabase } from "@/lib/mongodb";
 * const db = await connectToDatabase();
 */
