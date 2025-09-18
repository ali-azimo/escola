import express from "express";
import { criarEvento, listarEventos, buscarEvento, atualizarEvento, removerEvento } from "../controllers/eventos.Controller.js";
import { verifyToken } from "../utils/verifyToken.js";

const router = express.Router();

router.post("/", verifyToken, criarEvento);
router.get("/", listarEventos);
router.get("/:id", buscarEvento);
router.put("/:id", verifyToken, atualizarEvento);
router.delete("/:id", verifyToken, removerEvento);

export default router;
