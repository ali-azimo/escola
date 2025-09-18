import express from "express";
import { 
  createProfessor, 
  getProfessoresByEscola, 
  deleteProfessor, 
  getAlunosDoProfessor 
} from "../controllers/professor.controller.js";

const router = express.Router();

// Criar professor
router.post("/", createProfessor);

// Listar professores de uma escola
router.get("/escola/:escola_id", getProfessoresByEscola);

// Apagar professor
router.delete("/:id", deleteProfessor);

// Buscar alunos de um professor
router.get("/:professor_id/alunos", getAlunosDoProfessor);

export default router;
