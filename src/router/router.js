import { Router } from "express";
import { createExample } from "./exampleController.js";

const router = Router();

// Ruta de prueba (verificar que el server responde)
router.get("/", (req, res) => {
  res.status(200).json({ message: "API funcionando" });
});

// EJEMPLO de ruta RESTful.
router.post("/examples", createExample);

export default router;
