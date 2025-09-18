import db from "../db/db.Mysql.js";
import { errorHandler } from "../utils/erros.js";

// Criar evento
export const criarEvento = async (req, res, next) => {
  try {
    const { titulo, descricao, data_evento, escola_id } = req.body;

    // verificar role do utilizador (vem do token JWT decodificado)
    const userRole = req.user?.role;
    if (!["admin", "distrito", "escola"].includes(userRole)) {
      return next(errorHandler(403, "Não autorizado a criar eventos"));
    }

    const [result] = await db.query(
      "INSERT INTO eventos (titulo, descricao, data_evento, escola_id) VALUES (?,?,?,?)",
      [titulo, descricao, data_evento, escola_id || null]
    );

    res.status(201).json({
      id: result.insertId,
      titulo,
      descricao,
      data_evento,
      escola_id
    });
  } catch (err) {
    next(errorHandler(500, "Erro ao criar evento"));
  }
};

// Listar eventos
export const listarEventos = async (req, res, next) => {
  try {
    const [rows] = await db.query(
      `SELECT e.id, e.titulo, e.descricao, e.data_evento, es.nome AS escola
       FROM eventos e
       LEFT JOIN escolas es ON e.escola_id = es.id
       ORDER BY e.data_evento ASC`
    );
    res.json(rows);
  } catch (err) {
    next(errorHandler(500, "Erro ao listar eventos"));
  }
};

// Buscar evento por ID
export const buscarEvento = async (req, res, next) => {
  try {
    const [rows] = await db.query("SELECT * FROM eventos WHERE id = ?", [req.params.id]);
    if (rows.length === 0) return next(errorHandler(404, "Evento não encontrado"));
    res.json(rows[0]);
  } catch (err) {
    next(errorHandler(500, "Erro ao buscar evento"));
  }
};

// Atualizar evento
export const atualizarEvento = async (req, res, next) => {
  try {
    const { titulo, descricao, data_evento, escola_id } = req.body;

    const [result] = await db.query(
      "UPDATE eventos SET titulo=?, descricao=?, data_evento=?, escola_id=? WHERE id=?",
      [titulo, descricao, data_evento, escola_id || null, req.params.id]
    );

    if (result.affectedRows === 0) return next(errorHandler(404, "Evento não encontrado"));
    res.json({ message: "Evento atualizado com sucesso" });
  } catch (err) {
    next(errorHandler(500, "Erro ao atualizar evento"));
  }
};

// Remover evento
export const removerEvento = async (req, res, next) => {
  try {
    const [result] = await db.query("DELETE FROM eventos WHERE id = ?", [req.params.id]);
    if (result.affectedRows === 0) return next(errorHandler(404, "Evento não encontrado"));
    res.json({ message: "Evento removido com sucesso" });
  } catch (err) {
    next(errorHandler(500, "Erro ao remover evento"));
  }
};
