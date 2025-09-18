import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.Route.js";
import userRoutes from "./routes/user.Route.js";
import cors from "cors";
import cookieParser from "cookie-parser";
import eventosRoutes from "./routes/eventos.Route.js";
import escolasRoutes from "./routes/admin.Route.js";
import distritoRoutes from "./routes/distrito.Route.js";
import escolaRoutes from "./routes/escola.Route.js";

dotenv.config();
const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));

app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/eventos", eventosRoutes);
app.use("/api/escolas", escolasRoutes);
app.use("/api/distrito", distritoRoutes);
app.use("/api/escola", escolaRoutes);


// Middleware de erro
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || "Erro interno no servidor";
  res.status(statusCode).json({ success: false, message });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Servidor a correr na porta ${PORT}`));