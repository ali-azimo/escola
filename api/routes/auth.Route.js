import express from "express";
import { signup, signin, createUser } from "../controllers/auth.Controller.js";
import { verifyToken } from "../utils/verifyToken.js";

const router = express.Router();

// Público
router.post("/signup", signup);
router.post("/signin", signin);

// Apenas Admin pode criar user/customer
router.post("/create-user", verifyToken, createUser);

export default router;
