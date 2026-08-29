import express from "express";
import {
  createAluno,
  getAlunosByEscola,
  getAlunosByClasse,
  deleteAluno,
} from "../controllers/aluno.controller.js";
import { verifyToken } from "../utils/verifyToken.js";

const router = express.Router();

// Criar aluno
router.post("/", verifyToken, createAluno);

// Listar alunos de uma escola
router.get("/escola/:escola_id", verifyToken, getAlunosByEscola);

// Listar alunos de uma classe/turma
router.get("/escola/:escola_id/classe/:classe", verifyToken, getAlunosByClasse);
router.get("/escola/:escola_id/classe/:classe/:turma", verifyToken, getAlunosByClasse);

// Apagar aluno
router.delete("/:id", verifyToken, deleteAluno);

export default router;