import db from "../db/db.Mysql.js";
import bcrypt from "bcryptjs";
import { errorHandler } from "../utils/erros.js";

/**
 * Cadastro único (usuário + província + escola)
 */
export const createCadastroGeral = async (req, res, next) => {
  const connection = await db.getConnection();
  try {
    const {
      username,
      email,
      genero,
      password,
      role,
      phone,
      provincia,
      escola,
    } = req.body;

    if (!username || !email || !password || !provincia?.nome || !escola?.nome) {
      return next(errorHandler(400, "Campos obrigatórios em falta"));
    }

    await connection.beginTransaction();

    // 1. Criar ou reutilizar província
    let provinciaId;
    const [prov] = await connection.query(
      "SELECT id FROM provincias WHERE nome = ? AND distrito = ? AND bairro = ?",
      [provincia.nome, provincia.distrito, provincia.bairro]
    );

    if (prov.length > 0) {
      provinciaId = prov[0].id;
    } else {
      const [provResult] = await connection.query(
        "INSERT INTO provincias (nome, distrito, bairro) VALUES (?, ?, ?)",
        [provincia.nome, provincia.distrito, provincia.bairro]
      );
      provinciaId = provResult.insertId;
    }

    // 2. Criar escola ligada à província
    const [escResult] = await connection.query(
      "INSERT INTO escolas (nome, provincia_id) VALUES (?, ?)",
      [escola.nome, provinciaId]
    );
    const escolaId = escResult.insertId;

    // 3. Criar usuário ligado à escola
    const hashedPass = await bcrypt.hash(password, 10);

    const [userResult] = await connection.query(
      `INSERT INTO users (username, email, password, genero, role, phone, escola_id) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [username, email, hashedPass, genero, role, phone, escolaId]
    );

    await connection.commit();

    res.status(201).json({
      message: "Cadastro completo realizado com sucesso",
      userId: userResult.insertId,
      escolaId,
      provinciaId,
    });
  } catch (error) {
    await connection.rollback();
    next(error);
  } finally {
    connection.release();
  }
};
/**
 * Atualizar cadastro geral flexível (usuário + província + escola)
 */
export const updateCadastroGeral = async (req, res, next) => {
  const connection = await db.getConnection();
  try {
    const { id } = req.params; // id do usuário
    const { username, email, genero, role, phone, password, provincia, escola } = req.body;

    await connection.beginTransaction();

    // 1️⃣ Atualizar usuário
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
      const sql = `UPDATE users SET ${userUpdates.join(", ")} WHERE id = ?`;
      userValues.push(id);
      await connection.query(sql, userValues);
    }

    // 2️⃣ Atualizar escola/província apenas se enviados
    if (escola?.nome || provincia?.nome) {
      // Obter escola_id do usuário
      const [userRows] = await connection.query("SELECT escola_id FROM users WHERE id = ?", [id]);
      const escolaId = userRows[0]?.escola_id;

      if (!escolaId) throw errorHandler(404, "Usuário não está ligado a nenhuma escola");

      // Atualizar província
      if (provincia?.nome) {
        let provinciaId;
        if (provincia.id) {
          // Atualizar província existente
          await connection.query(
            "UPDATE provincias SET nome = ?, distrito = ?, bairro = ? WHERE id = ?",
            [provincia.nome, provincia.distrito, provincia.bairro, provincia.id]
          );
          provinciaId = provincia.id;
        } else {
          // Inserir nova província
          const [provResult] = await connection.query(
            "INSERT INTO provincias (nome, distrito, bairro) VALUES (?, ?, ?)",
            [provincia.nome, provincia.distrito, provincia.bairro]
          );
          provinciaId = provResult.insertId;
        }

        // Atualizar escola com novo provincia_id
        if (escolaId) {
          await connection.query(
            "UPDATE escolas SET provincia_id = ? WHERE id = ?",
            [provinciaId, escolaId]
          );
        }
      }

      // Atualizar escola
      if (escola?.nome) {
        await connection.query(
          "UPDATE escolas SET nome = ? WHERE id = ?",
          [escola.nome, escolaId]
        );
      }
    }

    await connection.commit();
    res.json({ message: "Cadastro atualizado com sucesso" });
  } catch (error) {
    await connection.rollback();
    next(error);
  } finally {
    connection.release();
  }
};


/**
 * Listar todas as escolas com sua província e usuários
 */
export const getCadastroGeral = async (req, res, next) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        e.id AS escola_id, e.nome AS escola_nome,
        p.id AS provincia_id, p.nome AS provincia_nome, p.distrito, p.bairro,
        u.id AS user_id, u.username, u.email, u.genero, u.role, u.phone
      FROM escolas e
      LEFT JOIN provincias p ON e.provincia_id = p.id
      LEFT JOIN users u ON u.escola_id = e.id
    `);

    // Estruturar dados em JSON (escola -> província + lista de usuários)
    const escolas = {};

    rows.forEach(r => {
      if (!escolas[r.escola_id]) {
        escolas[r.escola_id] = {
          id: r.escola_id,
          nome: r.escola_nome,
          provincia: {
            id: r.provincia_id,
            nome: r.provincia_nome,
            distrito: r.distrito,
            bairro: r.bairro,
          },
          users: [],
        };
      }

      if (r.user_id) {
        escolas[r.escola_id].users.push({
          id: r.user_id,
          username: r.username,
          email: r.email,
          genero: r.genero,
          role: r.role,
          phone: r.phone,
        });
      }
    });

    res.json(Object.values(escolas));
  } catch (error) {
    next(error);
  }
};

/**
 * Obter uma escola pelo ID, estruturada
 */
export const getCadastroGeralById = async (req, res, next) => {
  try {
    const { id } = req.params;

    const [rows] = await db.query(`
      SELECT 
        e.id AS escola_id, e.nome AS escola_nome,
        p.id AS provincia_id, p.nome AS provincia_nome, p.distrito, p.bairro,
        u.id AS user_id, u.username, u.email, u.genero, u.role, u.phone
      FROM escolas e
      LEFT JOIN provincias p ON e.provincia_id = p.id
      LEFT JOIN users u ON u.escola_id = e.id
      WHERE e.id = ?
    `, [id]);

    if (rows.length === 0) {
      return next(errorHandler(404, "Escola não encontrada"));
    }

    const escola = {
      id: rows[0].escola_id,
      nome: rows[0].escola_nome,
      provincia: {
        id: rows[0].provincia_id,
        nome: rows[0].provincia_nome,
        distrito: rows[0].distrito,
        bairro: rows[0].bairro,
      },
      users: [],
    };

    rows.forEach(r => {
      if (r.user_id) {
        escola.users.push({
          id: r.user_id,
          username: r.username,
          email: r.email,
          genero: r.genero,
          role: r.role,
          phone: r.phone,
        });
      }
    });

    res.json(escola);
  } catch (error) {
    next(error);
  }
};

/** Deletar cadastro geral (usuário + província + escola)
 */
export const deleteCadastroGeral = async (req, res, next) => {
  const connection = await db.getConnection();
  try {
    const { id } = req.params; // id da escola 
    await connection.beginTransaction();

    // 1. Deletar usuários ligados à escola
    await connection.query("DELETE FROM users WHERE escola_id = ?", [id]);
    // 2. Obter provincia_id antes de deletar a escola
    const [esc] = await connection.query(
      "SELECT provincia_id FROM escolas WHERE id = ?",  [id]
    );
    const provinciaId = esc[0]?.provincia_id;
    // 3. Deletar escola
    await connection.query("DELETE FROM escolas WHERE id = ?", [id]);
    // 4. Deletar província se não houver outras escolas associadas
    if (provinciaId) {
      const [otherSchools] = await connection.query(
        "SELECT COUNT(*) AS count FROM escolas WHERE provincia_id = ?",
        [provinciaId]
      );
      if (otherSchools[0].count === 0) {
        await connection.query("DELETE FROM provincias WHERE id = ?", [provinciaId]);
      }
    }   
    await connection.commit();
    res.json({ message: "Cadastro geral deletado com sucesso" });
  } catch (error) {
    await connection.rollback();
    next(error);
  } finally {
    connection.release();
  } 
};