import express from "express";
import { 
  createAluno, 
  getAlunosByEscola, 
  getAlunosByClasse, 
  deleteAluno 
} from "../controllers/aluno.controller.js";

const router = express.Router();

// Criar aluno
router.post("/", createAluno);

// Listar alunos de uma escola
router.get("/escola/:escola_id", getAlunosByEscola);

// Listar alunos de uma classe/turma
router.get("/escola/:escola_id/classe/:classe/:turma?", getAlunosByClasse);

// Apagar aluno
router.delete("/:id", deleteAluno);

export default router;
