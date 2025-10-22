import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import cors from "cors";
import authRoutes from "./routes/auth.js";
import UserEvent from "./models/event.js";

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Conexión Mongo
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://mongo:27017/notasdb";
mongoose.connect(MONGODB_URI);

// Usar rutas
app.use("/auth", authRoutes);

// Endpoint para obtener eventos recientes
app.get("/events", async (req, res) => {
  try {
    const { limit = 20 } = req.query;
    const events = await UserEvent.find().sort({ createdAt: -1 }).limit(Number(limit));
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ 
    status: "OK", 
    service: "usuarios-service",
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Usuarios Service corriendo en puerto ${PORT}`));
