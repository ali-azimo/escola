import db from "../db/db.Mysql.js";
import { errorHandler } from "../utils/erros.js";

/**
 * Criar professor
 */
export const createProfessor = async (req, res, next) => {
  const connection = await db.getConnection();
  try {
    const { escola_id, nome, email, nivel, classe_inicio, classe_fim } = req.body;

    if (!escola_id || !nome || !nivel || !classe_inicio || !classe_fim) {
      return res.status(400).json({ message: "Campos obrigatórios em falta" });
    }

    const [result] = await connection.query(
      `INSERT INTO professores (escola_id, nome, email, nivel, classe_inicio, classe_fim) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [escola_id, nome, email, nivel, classe_inicio, classe_fim]
    );

    res.status(201).json({ message: "Professor criado com sucesso", id: result.insertId });
  } catch (err) {
    next(errorHandler(500, "Erro ao criar professor", err));
  } finally {
    connection.release();
  }
};

/**
 * Listar professores por escola
 */
export const getProfessoresByEscola = async (req, res, next) => {
  const connection = await db.getConnection();
  try {
    const { escola_id } = req.params;

    const [rows] = await connection.query(
      "SELECT * FROM professores WHERE escola_id = ?",
      [escola_id]
    );

    res.status(200).json(rows);
  } catch (err) {
    next(errorHandler(500, "Erro ao buscar professores", err));
  } finally {
    connection.release();
  }
};

/**
 * Apagar professor
 */
export const deleteProfessor = async (req, res, next) => {
  const connection = await db.getConnection();
  try {
    const { id } = req.params;

    const [result] = await connection.query("DELETE FROM professores WHERE id = ?", [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Professor não encontrado" });
    }

    res.status(200).json({ message: "Professor apagado com sucesso" });
  } catch (err) {
    next(errorHandler(500, "Erro ao apagar professor", err));
  } finally {
    connection.release();
  }
};

/**
 * Buscar alunos de um professor (com base no nível e classes atribuídas)
 */
export const getAlunosDoProfessor = async (req, res, next) => {
  const connection = await db.getConnection();
  try {
    const { professor_id } = req.params;

    // Buscar professor
    const [profRows] = await connection.query(
      "SELECT * FROM professores WHERE id = ?",
      [professor_id]
    );

    if (profRows.length === 0) {
      return res.status(404).json({ message: "Professor não encontrado" });
    }

    const professor = profRows[0];

    // Buscar alunos dentro do intervalo de classes
    const [alunos] = await connection.query(
      `SELECT a.* 
       FROM alunos a
       WHERE a.escola_id = ? 
         AND a.classe BETWEEN ? AND ?`,
      [professor.escola_id, professor.classe_inicio, professor.classe_fim]
    );

    res.status(200).json(alunos);
  } catch (err) {
    next(errorHandler(500, "Erro ao buscar alunos do professor", err));
  } finally {
    connection.release();
  }
};
