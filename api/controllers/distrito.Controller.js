import db from "../db/db.Mysql.js";
import bcrypt from "bcryptjs";
import { errorHandler } from "../utils/erros.js";

/**
 * Criar escola + usuário
 */
export const createEscolaUsuario = async (req, res, next) => {
  const connection = await db.getConnection();
  try {
    const { nomeEscola, provinciaId, username, email, password, genero, role, phone } = req.body;

    if (!nomeEscola || !provinciaId || !username || !email || !password) {
      return next(errorHandler(400, "Campos obrigatórios em falta"));
    }

    await connection.beginTransaction();

    // 1️⃣ Criar escola
    const [existingEscola] = await connection.query(
      "SELECT id FROM escolas WHERE nome = ? AND provincia_id = ?",
      [nomeEscola, provinciaId]
    );

    let escolaId;
    if (existingEscola.length > 0) {
      escolaId = existingEscola[0].id;
    } else {
      const [escResult] = await connection.query(
        "INSERT INTO escolas (nome, provincia_id) VALUES (?, ?)",
        [nomeEscola, provinciaId]
      );
      escolaId = escResult.insertId;
    }

    // 2️⃣ Criar usuário ligado à escola
    const hashedPass = await bcrypt.hash(password, 10);
    const [userResult] = await connection.query(
      `INSERT INTO users (username, email, password, genero, role, phone, escola_id) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [username, email, hashedPass, genero, role, phone, escolaId]
    );

    await connection.commit();

    res.status(201).json({
      message: "Escola e usuário criados com sucesso",
      escolaId,
      userId: userResult.insertId
    });
  } catch (error) {
    await connection.rollback();
    next(error);
  } finally {
    connection.release();
  }
};

/**
 * Listar escolas com usuários
 */
export const getEscolasUsuarios = async (req, res, next) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        e.id AS escola_id, e.nome AS escola_nome,
        p.id AS provincia_id, p.nome AS provincia_nome,
        u.id AS user_id, u.username, u.email, u.genero, u.role, u.phone
      FROM escolas e
      LEFT JOIN provincias p ON e.provincia_id = p.id
      LEFT JOIN users u ON u.escola_id = e.id
    `);

    const escolas = {};
    rows.forEach(r => {
      if (!escolas[r.escola_id]) {
        escolas[r.escola_id] = {
          id: r.escola_id,
          nome: r.escola_nome,
          provincia: {
            id: r.provincia_id,
            nome: r.provincia_nome
          },
          users: []
        };
      }
      if (r.user_id) {
        escolas[r.escola_id].users.push({
          id: r.user_id,
          username: r.username,
          email: r.email,
          genero: r.genero,
          role: r.role,
          phone: r.phone
        });
      }
    });

    res.json(Object.values(escolas));
  } catch (error) {
    next(error);
  }
};

/**
 * Atualizar escola e/ou usuário
 */
export const updateEscolaUsuario = async (req, res, next) => {
  const connection = await db.getConnection();
  try {
    const { escolaId } = req.params;
    const { nomeEscola, provinciaId, username, email, password, genero, role, phone } = req.body;

    await connection.beginTransaction();

    // Atualizar escola
    if (nomeEscola || provinciaId) {
      const updates = [];
      const values = [];
      if (nomeEscola) { updates.push("nome = ?"); values.push(nomeEscola); }
      if (provinciaId) { updates.push("provincia_id = ?"); values.push(provinciaId); }
      values.push(escolaId);

      await connection.query(`UPDATE escolas SET ${updates.join(", ")} WHERE id = ?`, values);
    }

    // Atualizar usuários ligados
    const [users] = await connection.query("SELECT id FROM users WHERE escola_id = ?", [escolaId]);
    if (users.length > 0) {
      const userId = users[0].id; // Atualiza apenas o primeiro usuário por simplicidade
      const userUpdates = [];
      const userValues = [];

      if (username) { userUpdates.push("username = ?"); userValues.push(username); }
      if (email) { userUpdates.push("email = ?"); userValues.push(email); }
      if (genero) { userUpdates.push("genero = ?"); userValues.push(genero); }
      if (role) { userUpdates.push("role = ?"); userValues.push(role); }
      if (phone) { userUpdates.push("phone = ?"); userValues.push(phone); }
      if (password) { 
        const hashedPass = await bcrypt.hash(password, 10);
        userUpdates.push("password = ?"); 
        userValues.push(hashedPass); 
      }

      if (userUpdates.length > 0) {
        userValues.push(userId);
        await connection.query(`UPDATE users SET ${userUpdates.join(", ")} WHERE id = ?`, userValues);
      }
    }

    await connection.commit();
    res.json({ message: "Escola e usuário atualizados com sucesso" });
  } catch (error) {
    await connection.rollback();
    next(error);
  } finally {
    connection.release();
  }
};

/**
 * Deletar escola + usuários
 */
export const deleteEscolaUsuario = async (req, res, next) => {
  const connection = await db.getConnection();
  try {
    const { escolaId } = req.params;
    await connection.beginTransaction();

    // Deletar usuários ligados
    await connection.query("DELETE FROM users WHERE escola_id = ?", [escolaId]);

    // Deletar escola
    await connection.query("DELETE FROM escolas WHERE id = ?", [escolaId]);

    await connection.commit();
    res.json({ message: "Escola e usuários deletados com sucesso" });
  } catch (error) {
    await connection.rollback();
    next(error);
  } finally {
    connection.release();
  }
};
