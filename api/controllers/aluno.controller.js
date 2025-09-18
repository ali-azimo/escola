import db from "../db/db.Mysql.js";
import { errorHandler } from "../utils/erros.js";

/**
 * Criar aluno (respeitando limite de 25 alunos por sala)
 */
export const createAluno = async (req, res, next) => {
  const connection = await db.getConnection();
  try {
    const { escola_id, nome, classe, turma } = req.body;

    if (!escola_id || !nome || !classe) {
      return res.status(400).json({ message: "Campos obrigatórios em falta" });
    }

    // Se classe for 11 ou 12, turma é obrigatória (A, B, C)
    if ((classe === 11 || classe === 12) && !turma) {
      return res.status(400).json({ message: "Turma (A, B, C) é obrigatória para 11ª e 12ª classe" });
    }

    // Contar alunos já matriculados na sala (classe + turma)
    const [countRows] = await connection.query(
      `SELECT COUNT(*) as total 
       FROM alunos 
       WHERE escola_id = ? AND classe = ? AND (turma = ? OR ? IS NULL)`,
      [escola_id, classe, turma || null, turma || null]
    );

    if (countRows[0].total >= 25) {
      return res.status(400).json({ message: "Esta sala já atingiu o limite de 25 alunos" });
    }

    // Inserir aluno
    const [result] = await connection.query(
      `INSERT INTO alunos (escola_id, nome, classe, turma) 
       VALUES (?, ?, ?, ?)`,
      [escola_id, nome, classe, turma || null]
    );

    res.status(201).json({ message: "Aluno matriculado com sucesso", id: result.insertId });
  } catch (err) {
    next(errorHandler(500, "Erro ao cadastrar aluno", err));
  } finally {
    connection.release();
  }
};

/**
 * Listar alunos por escola
 */
export const getAlunosByEscola = async (req, res, next) => {
  const connection = await db.getConnection();
  try {
    const { escola_id } = req.params;

    const [rows] = await connection.query(
      "SELECT * FROM alunos WHERE escola_id = ?",
      [escola_id]
    );

    res.status(200).json(rows);
  } catch (err) {
    next(errorHandler(500, "Erro ao buscar alunos", err));
  } finally {
    connection.release();
  }
};

/**
 * Listar alunos por classe e turma
 */
export const getAlunosByClasse = async (req, res, next) => {
  const connection = await db.getConnection();
  try {
    const { escola_id, classe, turma } = req.params;

    const [rows] = await connection.query(
      `SELECT * FROM alunos 
       WHERE escola_id = ? AND classe = ? AND (turma = ? OR ? IS NULL)`,
      [escola_id, classe, turma || null, turma || null]
    );

    res.status(200).json(rows);
  } catch (err) {
    next(errorHandler(500, "Erro ao buscar alunos por classe", err));
  } finally {
    connection.release();
  }
};

/**
 * Apagar aluno
 */
export const deleteAluno = async (req, res, next) => {
  const connection = await db.getConnection();
  try {
    const { id } = req.params;

    const [result] = await connection.query("DELETE FROM alunos WHERE id = ?", [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Aluno não encontrado" });
    }

    res.status(200).json({ message: "Aluno apagado com sucesso" });
  } catch (err) {
    next(errorHandler(500, "Erro ao apagar aluno", err));
  } finally {
    connection.release();
  }
};
