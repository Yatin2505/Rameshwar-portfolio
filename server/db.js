import mongoose from "mongoose";

let state = "offline";
let memoryServer = null;

export function getDbState() {
  return state;
}

/*
  Uses MONGODB_URI (for example a MongoDB Atlas connection string) when it is set.
  Otherwise starts a temporary local MongoDB (mongodb-memory-server) so the site
  works on any machine without a separate database install.
  If neither is available the API falls back to the seed data in data/content.js.
*/
export async function connectDb() {
  try {
    if (process.env.MONGODB_URI) {
      await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 6000 });
      state = "connected";
      console.log("MongoDB connected (MONGODB_URI)");
    } else {
      const { MongoMemoryServer } = await import("mongodb-memory-server");
      memoryServer = await MongoMemoryServer.create();
      await mongoose.connect(memoryServer.getUri());
      state = "connected";
      console.log("MongoDB connected (in-memory development server)");
    }
  } catch (err) {
    state = "offline";
    console.warn("MongoDB unavailable, serving seed data:", err.message);
  }
  return state;
}

export async function stopDb() {
  try {
    await mongoose.disconnect();
    if (memoryServer) await memoryServer.stop();
  } catch {
    /* ignore shutdown errors */
  }
}
