import express from "express";
import {
  createCadastroGeral,
  updateCadastroGeral,
  deleteCadastroGeral,
  getCadastroGeral,
  getCadastroGeralById,
} from "../controllers/admin.Controller.js";

const router = express.Router(); // <-- isto estava a faltar

// Rotas do CRUD
router.get("/", getCadastroGeral);         // listar todas
router.get("/:id", getCadastroGeralById);  // buscar uma
router.post("/", createCadastroGeral);     // criar
router.put("/:id", updateCadastroGeral);   // atualizar
router.delete("/:id", deleteCadastroGeral); // deletar

export default router;
