// routes/usuarios.router.js
import express from "express";
const router = express.Router();

// Ruta de usuarios
router.get("/", (req, res) => {
  res.send("Ruta de usuarios");
});

export default router;
