import express from "express";
import {
  createEscolaCompleta,
  updateUsuario,
  getEscolasComUsuarios,
  deleteUsuario,
} from "../controllers/Escola.Controller.js";
import { verifyToken, verifyRole } from "../utils/verifyToken.js";

const router = express.Router();

// Todas as rotas exigem sessão autenticada (admin/distrito/escola)
router.use(verifyToken);
router.use(verifyRole(["admin", "distrito", "escola"]));

// Criar escola completa (professores, alunos e pais)
router.post("/", createEscolaCompleta);

// Listar escolas com todos os utilizadores
router.get("/", getEscolasComUsuarios);

// Atualizar utilizador (professor, aluno ou pai)
router.put("/usuarios/:userId", updateUsuario);

// Remover utilizador (professor, aluno ou pai)
router.delete("/usuarios/:userId", deleteUsuario);

export default router;