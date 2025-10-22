import express from "express";
import mongoose from "mongoose";
import bodyParser from "body-parser";
import cors from "cors";
import notasRoutes from "./routes/notas.js";
import Event from "./models/event.js";

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Conexión Mongo con manejo de errores
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://mongo:27017/notasdb";
mongoose.connect(MONGODB_URI)
  .then(() => console.log("Conectado a MongoDB"))
  .catch((error) => console.error("Error conectando a MongoDB:", error));

// Usar rutas
app.use("/notas", notasRoutes);

// Endpoint para obtener eventos recientes
app.get("/events", async (req, res) => {
  try {
    const { limit = 20 } = req.query;
    const events = await Event.find().sort({ createdAt: -1 }).limit(Number(limit));
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Ruta de salud
app.get("/health", (req, res) => {
  res.json({ status: "OK", service: "notas-service" });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Notas Service corriendo en puerto ${PORT}`));
