import express from "express";
import {
  createProfessor,
  getProfessoresByEscola,
  deleteProfessor,
  getAlunosDoProfessor,
} from "../controllers/Professor.Controller.js";
import { verifyToken } from "../utils/verifyToken.js";

const router = express.Router();

// Criar professor
router.post("/", verifyToken, createProfessor);

// Listar professores de uma escola
router.get("/escola/:escola_id", verifyToken, getProfessoresByEscola);

// Apagar professor
router.delete("/:id", verifyToken, deleteProfessor);

// Buscar alunos de um professor
router.get("/:professor_id/alunos", verifyToken, getAlunosDoProfessor);

export default router;