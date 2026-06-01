import express from "express";
import path from "path";
import cors from "cors";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

import { db } from "./server/db";
import authRouter from "./server/routes/auth";
import portfolioRouter from "./server/routes/portfolio";
import servicesRouter from "./server/routes/services";
import aboutRouter from "./server/routes/about";
import settingsRouter from "./server/routes/settings";
import contactRouter from "./server/routes/contact";
import messagesRouter from "./server/routes/messages";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Initialize and connect database
  await db.connect();

  // Basic Middleware
  app.use(cors());
  app.use(express.json({ limit: "15mb" }));
  app.use(express.urlencoded({ limit: "15mb", extended: true }));

  // Static directory for uploaded images/PDF portfolios
  const uploadsPath = path.join(process.cwd(), "uploads");
  app.use("/uploads", express.static(uploadsPath));

  // Mount API routers
  app.use("/api/auth", authRouter);
  app.use("/api/portfolio", portfolioRouter);
  app.use("/api/services", servicesRouter);
  app.use("/api/about", aboutRouter);
  app.use("/api/settings", settingsRouter);
  app.use("/api/contact", contactRouter);
  app.use("/api/messages", messagesRouter);

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "healthy", timestamp: new Date() });
  });

  // Client SPA integration
  if (process.env.NODE_ENV !== "production") {
    console.log("Starting server in DEVELOPMENT mode with Vite Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Ghazal Works Studio server is active on http://0.0.0.0:${PORT}`);
  });
}

startServer();
