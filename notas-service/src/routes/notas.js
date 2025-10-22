import express from "express";
import mongoose from "mongoose";
import Nota from "../models/nota.js";
import Event from "../models/event.js";

const router = express.Router();

// Crear nota
router.post("/", async (req, res) => {
  try {
    const nota = new Nota(req.body);
    await nota.save();
    await Event.create({
      type: "nota.created",
      entityId: String(nota._id),
      metadata: { titulo: nota.titulo, usuarioId: nota.usuarioId }
    });
    res.status(201).json(nota);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Listar notas
router.get("/", async (req, res) => {
  try {
    const notas = await Nota.find();
    res.json(notas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Actualizar nota
router.put("/:id", async (req, res) => {
  try {
    // Validar que el ID sea un ObjectId válido
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: "ID de nota inválido" });
    }

    const nota = await Nota.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true, runValidators: true }
    );
    
    if (!nota) {
      return res.status(404).json({ error: "Nota no encontrada" });
    }
    await Event.create({
      type: "nota.updated",
      entityId: String(nota._id),
      metadata: { titulo: nota.titulo, usuarioId: nota.usuarioId }
    });
    
    res.json(nota);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Eliminar nota
router.delete("/:id", async (req, res) => {
  try {
    // Validar que el ID sea un ObjectId válido
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ error: "ID de nota inválido" });
    }

    const nota = await Nota.findByIdAndDelete(req.params.id);
    
    if (!nota) {
      return res.status(404).json({ error: "Nota no encontrada" });
    }
    await Event.create({
      type: "nota.deleted",
      entityId: String(nota._id),
      metadata: { titulo: nota.titulo, usuarioId: nota.usuarioId }
    });
    
    res.json({ message: "Nota eliminada" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
