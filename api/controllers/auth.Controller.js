import bcryptjs from 'bcryptjs';
import jwt from 'jsonwebtoken';
import db from "../db/db.Mysql.js";
import { errorHandler } from "../utils/erros.js";

// SIGNUP (público) - apenas user/customer
export const signup = async (req, res, next) => {
  try {
    const { username, email, genero, password, phone } = req.body;

    if (!username || !email || !password || !phone || !genero) {
      return next(errorHandler(400, "Todos os campos são obrigatórios"));
    }

    // Verificar se já existe email
    const [existingUser] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
    if (existingUser.length > 0) {
      return next(errorHandler(400, "Email já registado"));
    }

    const hashedPassword = bcryptjs.hashSync(password, 10);

    // role sempre "user" para signup público
    const finalRole = "aluno";

    await db.query(
      "INSERT INTO users (username, email, genero, password, role, phone) VALUES (?, ?, ?, ?, ?, ?)",
      [username, email, genero, hashedPassword, finalRole, phone]
    );

    res.status(201).json({ message: "Conta criada com sucesso", role: finalRole });
  } catch (err) {
    next(err);
  }
}


// CREATE USER BY ADMIN
export const createUser = async (req, res, next) => {
  try {
    const { role } = req.user;

    // Apenas admin, distrito ou escola podem criar utilizadores
    if (!["admin", "distrito", "escola"].includes(role)) {
      return next(errorHandler(403, "Não tem permissão para criar utilizadores"));
    }

    const { username, email, genero, password, userRole, phone, avatar } = req.body;

    if (!username || !email || !password || !userRole || !phone) {
      return next(errorHandler(400, "Todos os campos são obrigatórios"));
    }

    // Apenas admin pode criar outros admin
    if (userRole === "admin" && role !== "admin") {
      return next(errorHandler(403, "Apenas administradores podem criar outros administradores"));
    }

    const [existingUser] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
    if (existingUser.length > 0) {
      return next(errorHandler(400, "Email já registado"));
    }

    const hashedPassword = bcryptjs.hashSync(password, 10);

    await db.query(
      "INSERT INTO users (username, email, genero, password, role, phone, avatar) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [username, email, genero, hashedPassword, userRole, phone, avatar || null]
    );

    res.status(201).json({
      message: "Conta criada com sucesso",
      role: userRole,
      success: true
    });
  } catch (err) {
    next(err);
  }
};


// SIGNIN
export const signin = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return next(errorHandler(400, "Email e password são obrigatórios"));
    }

    const [users] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
    if (users.length === 0) {
      return next(errorHandler(404, "Utilizador não encontrado"));
    }

    const user = users[0];
    const validPassword = bcryptjs.compareSync(password, user.password);
    if (!validPassword) {
      return next(errorHandler(400, "Credenciais inválidas"));
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // Set cookie with token
    res.cookie('access_token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
    });

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user;
    
    res.status(200).json({
      success: true,
      message: "Login realizado com sucesso",
      user: userWithoutPassword,
      token
    });
  } catch (err) {
    console.error("Signin error:", err);
    next(errorHandler(500, "Erro interno do servidor"));
  }
};

