import express from "express";
import { 
  updateUser, 
  deleteUser, 
  signOut, 
  getUser, 
  getAllUsers,
  getMe
} from "../controllers/user.Controller.js";
import { verifyToken } from "../utils/verifyToken.js";

const router = express.Router();

// 🔐 todas as rotas precisam estar autenticadas
router.use(verifyToken);

router.get("/me", getMe)
// atualizar utilizador (user ou admin)

router.put("/:id", updateUser);

// obter dados de um utilizador (user ou admin)
router.get("/:id", getUser);


//OBTER TODOS OS UTILIZADORES (APENAS ADMIN)
router.get("/", getAllUsers);

// eliminar utilizador (user ou admin)
router.delete("/:id", deleteUser);

// terminar sessão (limpa token no front)
router.post("/signout", signOut);

export default router;
