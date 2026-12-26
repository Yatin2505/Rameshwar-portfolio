import "dotenv/config";
import express from "express";
import cors from "cors";
import path from "node:path";
import fs from "node:fs";
import { fileURLToPath } from "node:url";
import { connectDb, getDbState, stopDb } from "./db.js";
import Content from "./models/Content.js";
import { seedContent } from "./data/content.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
/* APP_PORT keeps the port predictable even when another tool sets PORT */
const PORT = Number(process.env.APP_PORT) || 5000;
const HOST = process.env.APP_HOST || "127.0.0.1";

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, db: getDbState() });
});

app.get("/api/content", async (_req, res) => {
  try {
    if (getDbState() === "connected") {
      let doc = await Content.findOne({ key: "main" }).lean();
      if (!doc) {
        doc = await Content.create({ key: "main", data: seedContent });
        doc = doc.toObject();
      }
      return res.json({ source: "mongodb", ...doc.data });
    }
  } catch (err) {
    console.warn("Content read failed, using seed data:", err.message);
  }
  return res.json({ source: "seed", ...seedContent });
});

/* Serve the built React app in production */
const distDir = path.resolve(__dirname, "../client/dist");
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.use((req, res, next) => {
    if (req.method !== "GET" || req.path.startsWith("/api")) return next();
    res.sendFile(path.join(distDir, "index.html"));
  });
}

async function start() {
  await connectDb();
  app.listen(PORT, HOST, () => {
    console.log(`Server running at http://${HOST}:${PORT} (db: ${getDbState()})`);
  });
}

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, async () => {
    await stopDb();
    process.exit(0);
  });
}

start();
