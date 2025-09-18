import db from "../db/db.Mysql.js";
import bcrypt from "bcryptjs";
import { errorHandler } from "../utils/erros.js";


/**
 * Criar escola + professores + alunos + pais
 */
export const createEscolaCompleta = async (req, res, next) => {
  const connection = await db.getConnection();
  try {
    const {
      nomeEscola,
      provinciaId,
      professores, // [{username, email, password, genero, phone, formacao, classe, nivel, ano_letivo}]
      alunos,      // [{username, email, password, genero, phone, classe, nivel, ano_letivo}]
      pais         // [{username, email, password, genero, phone}]
    } = req.body;

    if (!nomeEscola || !provinciaId) {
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

    // Função auxiliar para criar usuário
    const criarUsuario = async (user, role) => {
      const hashedPass = await bcrypt.hash(user.password, 10);
      const [result] = await connection.query(
        `INSERT INTO users (username, email, password, genero, role, phone, escola_id)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [user.username, user.email, hashedPass, user.genero, role, user.phone, escolaId]
      );
      return result.insertId;
    };

    // 2️⃣ Criar professores
    if (professores && professores.length > 0) {
      for (let prof of professores) {
        const userId = await criarUsuario(prof, "professor");
        await connection.query(
          `INSERT INTO professores (user_id, formacao, classe, nivel, ano_letivo)
           VALUES (?, ?, ?, ?, ?)`,
          [userId, prof.formacao, prof.classe, prof.nivel, prof.ano_letivo]
        );
      }
    }

    // 3️⃣ Criar alunos
    if (alunos && alunos.length > 0) {
      for (let aluno of alunos) {
        const userId = await criarUsuario(aluno, "aluno");
        // Criar registro na tabela turma
        await connection.query(
          `INSERT INTO turma (user_id, classe, nivel, ano_letivo)
           VALUES (?, ?, ?, ?)`,
          [userId, aluno.classe, aluno.nivel, aluno.ano_letivo]
        );
      }
    }

    // 4️⃣ Criar pais
    if (pais && pais.length > 0) {
      for (let p of pais) {
        await criarUsuario(p, "pai");
      }
    }

    await connection.commit();
    res.status(201).json({ message: "Escola, professores, alunos e pais criados com sucesso", escolaId });
  } catch (error) {
    await connection.rollback();
    next(error);
  } finally {
    connection.release();
  }
};
/**
 * Atualizar usuário (professor, aluno ou pai)
 */
export const updateUsuario = async (req, res, next) => {
  const connection = await db.getConnection();
  try {
    const { userId } = req.params;
    const { username, email, password, genero, phone, role, formacao, classe, nivel, ano_letivo } = req.body;

    await connection.beginTransaction();

    // 1️⃣ Atualizar tabela users
    const userUpdates = [];
    const userValues = [];

    if (username) userUpdates.push("username = ?"), userValues.push(username);
    if (email) userUpdates.push("email = ?"), userValues.push(email);
    if (genero) userUpdates.push("genero = ?"), userValues.push(genero);
    if (phone) userUpdates.push("phone = ?"), userValues.push(phone);
    if (role) userUpdates.push("role = ?"), userValues.push(role);
    if (password) {
      const hashedPass = await bcrypt.hash(password, 10);
      userUpdates.push("password = ?"), userValues.push(hashedPass);
    }

    if (userUpdates.length > 0) {
      userValues.push(userId);
      await connection.query(`UPDATE users SET ${userUpdates.join(", ")} WHERE id = ?`, userValues);
    }

    // 2️⃣ Atualizar tabela professores (se for professor)
    if (role === "professor") {
      const profUpdates = [];
      const profValues = [];
      if (formacao) profUpdates.push("formacao = ?"), profValues.push(formacao);
      if (classe) profUpdates.push("classe = ?"), profValues.push(classe);
      if (nivel) profUpdates.push("nivel = ?"), profValues.push(nivel);
      if (ano_letivo) profUpdates.push("ano_letivo = ?"), profValues.push(ano_letivo);

      if (profUpdates.length > 0) {
        profValues.push(userId);
        await connection.query(`UPDATE professores SET ${profUpdates.join(", ")} WHERE user_id = ?`, profValues);
      }
    }

    // 3️⃣ Atualizar tabela turma (se for aluno)
    if (role === "aluno") {
      const turmaUpdates = [];
      const turmaValues = [];
      if (classe) turmaUpdates.push("classe = ?"), turmaValues.push(classe);
      if (nivel) turmaUpdates.push("nivel = ?"), turmaValues.push(nivel);
      if (ano_letivo) turmaUpdates.push("ano_letivo = ?"), turmaValues.push(ano_letivo);

      if (turmaUpdates.length > 0) {
        turmaValues.push(userId);
        await connection.query(`UPDATE turma SET ${turmaUpdates.join(", ")} WHERE user_id = ?`, turmaValues);
      }
    }

    await connection.commit();
    res.json({ message: "Usuário atualizado com sucesso" });
  } catch (error) {
    await connection.rollback();
    next(error);
  } finally {
    connection.release();
  }
};
/**
 * Listar escolas com todos os usuários (professores, alunos e pais)
 */
export const getEscolasComUsuarios = async (req, res, next) => {
  try {
    const [rows] = await db.query(`
      SELECT 
        e.id AS escola_id, e.nome AS escola_nome,
        p.id AS provincia_id, p.nome AS provincia_nome,
        u.id AS user_id, u.username, u.email, u.genero, u.role, u.phone,
        pr.formacao AS prof_formacao, pr.classe AS prof_classe, pr.nivel AS prof_nivel, pr.ano_letivo AS prof_ano,
        t.classe AS turma_classe, t.nivel AS turma_nivel, t.ano_letivo AS turma_ano
      FROM escolas e
      LEFT JOIN provincias p ON e.provincia_id = p.id
      LEFT JOIN users u ON u.escola_id = e.id
      LEFT JOIN professores pr ON pr.user_id = u.id
      LEFT JOIN turma t ON t.user_id = u.id
    `);

    const escolas = {};

    rows.forEach(r => {
      if (!escolas[r.escola_id]) {
        escolas[r.escola_id] = {
          id: r.escola_id,
          nome: r.escola_nome,
          provincia: { id: r.provincia_id, nome: r.provincia_nome },
          usuarios: []
        };
      }

      if (r.user_id) {
        const usuario = {
          id: r.user_id,
          username: r.username,
          email: r.email,
          genero: r.genero,
          role: r.role,
          phone: r.phone
        };

        if (r.role === "professor") {
          usuario.professor = {
            formacao: r.prof_formacao,
            classe: r.prof_classe,
            nivel: r.prof_nivel,
            ano_letivo: r.prof_ano
          };
        }

        if (r.role === "aluno") {
          usuario.aluno = {
            classe: r.turma_classe,
            nivel: r.turma_nivel,
            ano_letivo: r.turma_ano
          };
        }

        escolas[r.escola_id].usuarios.push(usuario);
      }
    });

    res.json(Object.values(escolas));
  } catch (error) {
    next(error);
  }
};

/**
 * Deletar usuário (professor, aluno ou pai)
 */
export const deleteUsuario = async (req, res, next) => {
  const connection = await db.getConnection();
  try {
    const { userId } = req.params;

    await connection.beginTransaction();

    // 1️⃣ Deletar da tabela professores se existir
    await connection.query("DELETE FROM professores WHERE user_id = ?", [userId]);

    // 2️⃣ Deletar da tabela turma se existir
    await connection.query("DELETE FROM turma WHERE user_id = ?", [userId]);

    // 3️⃣ Deletar da tabela users
    await connection.query("DELETE FROM users WHERE id = ?", [userId]);

    await connection.commit();
    res.json({ message: "Usuário deletado com sucesso" });
  } catch (error) {
    await connection.rollback();
    next(error);
  } finally {
    connection.release();
  }
};
