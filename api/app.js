import express from "express";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRoutes from "./routes/auth.Route.js";
import userRoutes from "./routes/user.Route.js";
import eventosRoutes from "./routes/eventos.Route.js";
import escolasRoutes from "./routes/admin.Route.js";
import distritoRoutes from "./routes/distrito.Route.js";
import escolaRoutes from "./routes/escola.Route.js";
import alunoRoutes from "./routes/aluno.Route.js";
import professorRoutes from "./routes/professor.Route.js";

dotenv.config();

// Chave de emergência para instalações locais sem .env
if (!process.env.JWT_SECRET) {
  process.env.JWT_SECRET = "controlo-escolar-secret";
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distPath = path.resolve(__dirname, "../front/dist");

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:4000"],
  credentials: true,
}));

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/eventos", eventosRoutes);
app.use("/api/escolas", escolasRoutes);
app.use("/api/distrito", distritoRoutes);
app.use("/api/escola", escolaRoutes);
app.use("/api/alunos", alunoRoutes);
app.use("/api/professores", professorRoutes);

// Servir o frontend compilado (produção / Electron)
app.use(express.static(distPath));

// Fallback SPA: qualquer pedido GET não-API devolve o index.html
app.use((req, res, next) => {
  if (req.method !== "GET" || req.path.startsWith("/api")) return next();
  res.sendFile(path.join(distPath, "index.html"));
});

// Middleware de erro
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Erro interno no servidor";
  res.status(statusCode).json({ success: false, message });
});

export default app;