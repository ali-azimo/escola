import React, { useEffect, useState } from "react";
import { FaUserGraduate, FaPlus, FaTrash, FaSearch } from "react-icons/fa";

export default function EstudantesDistrito() {
  const [escolas, setEscolas] = useState([]);
  const [escolaId, setEscolaId] = useState("");
  const [alunos, setAlunos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState(null);
  const [form, setForm] = useState({ nome: "", classe: 10, turma: "" });
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetch("/api/escolas", { credentials: "include" })
      .then((res) => {
        if (!res.ok) throw new Error("Sem permissão para listar escolas");
        return res.json();
      })
      .then((data) => {
        setEscolas(Array.isArray(data) ? data : []);
        if (Array.isArray(data) && data.length > 0) setEscolaId(String(data[0].id));
      })
      .catch((err) => setError(err.message));
  }, []);

  useEffect(() => {
    if (!escolaId) return;
    setLoading(true);
    setError(null);
    setAlunos([]);
    fetch(`/api/alunos/escola/${escolaId}`, { credentials: "include" })
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setAlunos(Array.isArray(data) ? data : []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [escolaId]);

  const adicionarAluno = async (e) => {
    e.preventDefault();
    setMessage(null);
    setError(null);
    try {
      const res = await fetch("/api/alunos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ escola_id: Number(escolaId), ...form, turma: form.turma || null }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || data.error || "Erro ao matricular");
      setMessage(data.message || "Aluno matriculado com sucesso");
      setForm({ nome: "", classe: 10, turma: "" });
      setShowForm(false);
      const res2 = await fetch(`/api/alunos/escola/${escolaId}`, { credentials: "include" });
      setAlunos(res2.ok ? await res2.json() : alunos);
    } catch (err) {
      setError(err.message);
    }
  };

  const removerAluno = async (id) => {
    try {
      await fetch(`/api/alunos/${id}`, { method: "DELETE", credentials: "include" });
      setAlunos(alunos.filter((a) => a.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Estudantes por Escola</h2>

      {error && <div className="mb-4 rounded-xl bg-rose-50 border border-rose-200 p-4 text-sm text-rose-700">{error}</div>}
      {message && <div className="mb-4 rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-700">{message}</div>}

      <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
        <div className="flex-1">
          <label className="block text-sm font-medium text-gray-700 mb-1">Escola</label>
          <select
            value={escolaId}
            onChange={(e) => setEscolaId(e.target.value)}
            className="w-full md:w-96 px-4 py-2 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-blue-500 outline-none"
          >
            {escolas.length === 0 && <option value="">Sem escolas registadas</option>}
            {escolas.map((esc) => (
              <option key={esc.id} value={esc.id}>{esc.nome}</option>
            ))}
          </select>
        </div>
        <div className="relative md:w-72 self-end">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FaSearch className="text-gray-400" />
          </div>
          <input placeholder="Pesquisar aluno..." className="pl-10 pr-4 py-2 w-full rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>
        <button onClick={() => setShowForm(!showForm)}
          className="inline-flex items-center gap-2 px-4 py-2.5 self-end bg-blue-600 text-white rounded-lg hover:bg-blue-700">
          <FaPlus /> Matricular Aluno
        </button>
      </div>

      {showForm && (
        <form onSubmit={adicionarAluno} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6 grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nome</label>
            <input required value={form.nome} onChange={(e) => setForm({ ...form, nome: e.target.value })}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Classe</label>
            <select value={form.classe} onChange={(e) => setForm({ ...form, classe: e.target.value })}
              className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-blue-500 outline-none">
              {[8, 9, 10, 11, 12].map((c) => <option key={c} value={c}>{c}ª Classe</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Turma</label>
            <input value={form.turma} onChange={(e) => setForm({ ...form, turma: e.target.value })} placeholder="A, B, C..."
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none" />
          </div>
          <div className="self-end">
            <button type="submit" className="w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">Guardar</button>
          </div>
        </form>
      )}

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b flex items-center gap-2">
          <FaUserGraduate className="text-blue-500" />
          <h3 className="font-semibold text-gray-800">Matriculados</h3>
          <span className="ml-auto text-sm text-gray-500">{alunos.length} aluno(s)</span>
        </div>
        {loading ? (
          <div className="p-8 text-center text-gray-500">A carregar alunos...</div>
        ) : alunos.length === 0 ? (
          <div className="p-8 text-center text-gray-500">Nenhum aluno matriculado nesta escola.</div>
        ) : (
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Nome</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Classe</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Turma</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Ações</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {alunos.map((a) => (
                <tr key={a.id}>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{a.nome}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{a.classe}ª</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{a.turma || "—"}</td>
                  <td className="px-6 py-4 text-right">
                    <button onClick={() => removerAluno(a.id)} className="text-red-600 hover:text-red-800">
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}