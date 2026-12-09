import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth-routes.js";
import eventRoutes from "./routes/event-routes.js";

const app = express();

// Middleware'ler
app.use(cors({ origin: process.env.CORS_ORIGIN }));
app.use(express.json());

// Health-check endpoint'i
app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    time: new Date().toISOString(),
    student: "2221032076",
  });
});

// Route Bağlantıları
app.use("/auth", authRoutes);
app.use("/events", eventRoutes);

// Tanımsız adresler için 404 handler
app.use((req, res) => {
  res.status(404).json({ error: { message: "Route not found" } });
});

// Merkezi hata yakalayıcı middleware
app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).json({ error: { message: "Server error" } });
});

export default app;