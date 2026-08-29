import express from "express";
import {
  createEscolaUsuario,
  getEscolasUsuarios,
  updateEscolaUsuario,
  deleteEscolaUsuario
} from "../controllers/distrito.Controller.js";
import { verifyToken, verifyRole } from "../utils/verifyToken.js";

const router = express.Router();

// Criar escola + usuário: apenas admin/distrito
router.use(verifyToken);
router.use(verifyRole(["admin", "distrito"]));

router.post("/", createEscolaUsuario);
router.get("/", getEscolasUsuarios);
router.put("/:escolaId", updateEscolaUsuario);
router.delete("/:escolaId", deleteEscolaUsuario);

export default router;