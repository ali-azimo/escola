import express from "express";
import {
  createEscolaUsuario,
  getEscolasUsuarios,
  updateEscolaUsuario,
  deleteEscolaUsuario
} from "../controllers/distrito.Controller.js"; // ajusta o caminho conforme a tua pasta

const router = express.Router();

// Criar escola + usuário
// POST /escolas
router.post("/", createEscolaUsuario);

// Listar todas as escolas com usuários
// GET /escolas
router.get("/", getEscolasUsuarios);

// Atualizar escola + usuário
// PUT /escolas/:escolaId
router.put("/:escolaId", updateEscolaUsuario);

// Deletar escola + usuários
// DELETE /escolas/:escolaId
router.delete("/:escolaId", deleteEscolaUsuario);

export default router;
