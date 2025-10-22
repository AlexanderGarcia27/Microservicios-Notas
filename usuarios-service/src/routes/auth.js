import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/user.js";
import UserEvent from "../models/event.js";

const router = express.Router();

// Registro
router.post("/register", async (req, res) => {
  try {
    const { nombre, email, password } = req.body;
    const hashed = await bcrypt.hash(password, 10);

    const user = new User({ nombre, email, password: hashed });
    await user.save();

    await UserEvent.create({
      type: "user.registered",
      entityId: String(user._id),
      metadata: { nombre, email }
    });

    res.status(201).json({ message: "Usuario registrado" });
  } catch (error) {
    res.status(400).json({ error: "Error al registrar usuario" });
  }
});

// Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: "Usuario no encontrado" });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(400).json({ message: "Credenciales inválidas" });

  const token = jwt.sign({ id: user._id }, "secretkey", { expiresIn: "1h" });
  await UserEvent.create({
    type: "user.logged_in",
    entityId: String(user._id),
    metadata: { email }
  });
  res.json({ token });
});

export default router;
