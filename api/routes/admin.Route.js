import express from "express";
import {
  createCadastroGeral,
  updateCadastroGeral,
  deleteCadastroGeral,
  getCadastroGeral,
  getCadastroGeralById,
} from "../controllers/admin.Controller.js";
import { verifyToken, verifyRole } from "../utils/verifyToken.js";

const router = express.Router();

// CRUD de escolas: apenas admin/distrito autenticados
router.use(verifyToken);
router.use(verifyRole(["admin", "distrito"]));

router.get("/", getCadastroGeral);         // listar todas
router.get("/:id", getCadastroGeralById);  // buscar uma
router.post("/", createCadastroGeral);     // criar
router.put("/:id", updateCadastroGeral);   // atualizar
router.delete("/:id", deleteCadastroGeral); // deletar

export default router;