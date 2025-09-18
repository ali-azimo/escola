import React, { useState, useEffect, useCallback } from "react";
import { useSelector } from "react-redux";
import { FiCalendar, FiEdit, FiTrash2, FiPlus, FiX, FiInfo } from "react-icons/fi";
import { IoSchool } from "react-icons/io5";

export default function Eventos() {
  const { currentUser } = useSelector((state) => state.user);
  const [eventos, setEventos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [form, setForm] = useState({
    titulo: "",
    descricao: "",
    data_evento: "",
    escola_id: currentUser?.role === "escola" ? currentUser.escola_id : ""
  });
  const [editId, setEditId] = useState(null);
  const [viewMode, setViewMode] = useState("list"); // 'list' or 'form'
  const [selectedEvent, setSelectedEvent] = useState(null);

  const fetchEventos = useCallback(async () => {
    try {
      const res = await fetch("/api/eventos", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      
      if (!res.ok) throw new Error("Erro ao carregar eventos");
      const data = await res.json();
      setEventos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEventos();
  }, [fetchEventos]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const resetForm = () => {
    setForm({
      titulo: "",
      descricao: "",
      data_evento: "",
      escola_id: currentUser?.role === "escola" ? currentUser.escola_id : ""
    });
    setEditId(null);
    setViewMode("list");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    
    try {
      const url = editId ? `/api/eventos/${editId}` : "/api/eventos";
      const method = editId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify(form)
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || "Erro ao salvar evento");
      }

      await fetchEventos();
      resetForm();
      setSuccess(editId ? "Evento atualizado com sucesso!" : "Evento criado com sucesso!");
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (evento) => {
    setEditId(evento.id);
    setForm({
      titulo: evento.titulo,
      descricao: evento.descricao,
      data_evento: evento.data_evento?.split("T")[0] || "",
      escola_id: evento.escola_id || ""
    });
    setViewMode("form");
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Tem certeza que deseja remover este evento?")) return;

    try {
      const res = await fetch(`/api/eventos/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });

      if (!res.ok) throw new Error("Erro ao remover evento");
      await fetchEventos();
      setSuccess("Evento removido com sucesso!");
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleViewDetails = (evento) => {
    setSelectedEvent(evento);
  };

  const closeModal = () => {
    setSelectedEvent(null);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Gestão de Eventos</h1>
          <p className="mt-2 text-lg text-gray-600">
            Crie e gerencie eventos para sua escola ou organização
          </p>
        </div>

        {/* Alertas */}
        {error && (
          <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-4 rounded-md">
            <div className="flex">
              <div className="flex-shrink-0">
                <FiX className="h-5 w-5 text-red-400" />
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}

        {success && (
          <div className="mb-6 bg-green-50 border-l-4 border-green-500 p-4 rounded-md">
            <div className="flex">
              <div className="flex-shrink-0">
                <FiInfo className="h-5 w-5 text-green-400" />
              </div>
              <div className="ml-3">
                <p className="text-sm text-green-700">{success}</p>
              </div>
            </div>
          </div>
        )}

        {/* Botão para adicionar evento (quando na visualização de lista) */}
        {viewMode === "list" && (
          <div className="mb-6 flex justify-end">
            <button
              onClick={() => setViewMode("form")}
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              <FiPlus className="mr-2 h-5 w-5" />
              Novo Evento
            </button>
          </div>
        )}

        {/* Formulário */}
        {viewMode === "form" && (
          <div className="bg-white shadow overflow-hidden rounded-lg mb-8">
            <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">
                {editId ? "Editar Evento" : "Criar Novo Evento"}
              </h3>
            </div>
            <form onSubmit={handleSubmit} className="px-4 py-5 sm:p-6">
              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label htmlFor="titulo" className="block text-sm font-medium text-gray-700">
                    Título do Evento *
                  </label>
                  <input
                    type="text"
                    name="titulo"
                    id="titulo"
                    value={form.titulo}
                    onChange={handleChange}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    required
                    maxLength={100}
                    placeholder="Ex: Festa de Aniversário da Escola"
                  />
                </div>

                <div>
                  <label htmlFor="data_evento" className="block text-sm font-medium text-gray-700">
                    Data do Evento *
                  </label>
                  <input
                    type="date"
                    name="data_evento"
                    id="data_evento"
                    value={form.data_evento}
                    onChange={handleChange}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="descricao" className="block text-sm font-medium text-gray-700">
                    Descrição *
                  </label>
                  <textarea
                    name="descricao"
                    id="descricao"
                    value={form.descricao}
                    onChange={handleChange}
                    rows={4}
                    className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                    required
                    maxLength={500}
                    placeholder="Descreva detalhes sobre o evento..."
                  />
                </div>

                {currentUser?.role === "admin" && (
                  <div>
                    <label htmlFor="escola_id" className="block text-sm font-medium text-gray-700">
                      ID da Escola
                    </label>
                    <input
                      type="number"
                      name="escola_id"
                      id="escola_id"
                      value={form.escola_id}
                      onChange={handleChange}
                      className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                      min="1"
                      placeholder="ID da escola"
                    />
                  </div>
                )}
              </div>

              <div className="mt-6 flex items-center justify-between">
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  <FiX className="mr-2 h-5 w-5" />
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  {editId ? "Atualizar Evento" : "Criar Evento"}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Lista de Eventos */}
        <div className="bg-white shadow overflow-hidden rounded-lg">
          <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">Lista de Eventos</h3>
            <p className="mt-1 text-sm text-gray-500">
              Todos os eventos cadastrados no sistema
            </p>
          </div>
          <div className="px-4 py-5 sm:p-6">
            {eventos.length === 0 ? (
              <div className="text-center py-8">
                <FiCalendar className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">Nenhum evento encontrado</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Comece criando um novo evento.
                </p>
                <div className="mt-6">
                  <button
                    onClick={() => setViewMode("form")}
                    className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    <FiPlus className="mr-2 h-5 w-5" />
                    Novo Evento
                  </button>
                </div>
              </div>
            ) : (
              <ul className="divide-y divide-gray-200">
                {eventos.map((ev) => (
                  <li key={ev.id} className="py-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-blue-600 truncate">
                          {ev.titulo}
                        </p>
                        <p className="mt-1 flex items-center text-sm text-gray-500">
                          <FiCalendar className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                          {new Date(ev.data_evento).toLocaleDateString('pt-BR')}
                        </p>
                        <p className="mt-1 flex items-center text-sm text-gray-500">
                          <IoSchool className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                          {ev.escola || "Geral"}
                        </p>
                      </div>
                      <div className="flex items-center space-x-4">
                        <button
                          onClick={() => handleViewDetails(ev)}
                          className="inline-flex items-center p-1.5 border border-transparent rounded-full shadow-sm text-white bg-gray-400 hover:bg-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-400"
                        >
                          <FiInfo className="h-4 w-4" />
                        </button>
                        {(currentUser?.role === "admin" || currentUser?.escola_id === ev.escola_id) && (
                          <>
                            <button
                              onClick={() => handleEdit(ev)}
                              className="inline-flex items-center p-1.5 border border-transparent rounded-full shadow-sm text-white bg-yellow-500 hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
                            >
                              <FiEdit className="h-4 w-4" />
                            </button>
                            <button
                              onClick={() => handleDelete(ev.id)}
                              className="inline-flex items-center p-1.5 border border-transparent rounded-full shadow-sm text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-600"
                            >
                              <FiTrash2 className="h-4 w-4" />
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* Modal de Detalhes do Evento */}
      {selectedEvent && (
        <div className="fixed z-10 inset-0 overflow-y-auto">
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 transition-opacity" aria-hidden="true">
              <div className="absolute inset-0 bg-gray-500 opacity-75" onClick={closeModal}></div>
            </div>

            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

            <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
              <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
                <div className="sm:flex sm:items-start">
                  <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">
                      {selectedEvent.titulo}
                    </h3>
                    <div className="mt-4">
                      <div className="flex items-center mt-2 text-sm text-gray-500">
                        <FiCalendar className="mr-2 h-4 w-4" />
                        <span>{new Date(selectedEvent.data_evento).toLocaleDateString('pt-BR')}</span>
                      </div>
                      <div className="flex items-center mt-2 text-sm text-gray-500">
                        <FiSchool className="mr-2 h-4 w-4" />
                        <span>{selectedEvent.escola || "Geral"}</span>
                      </div>
                      <div className="mt-4">
                        <h4 className="text-sm font-medium text-gray-700">Descrição</h4>
                        <p className="mt-1 text-sm text-gray-500">{selectedEvent.descricao}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
                <button
                  type="button"
                  onClick={closeModal}
                  className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-base font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                >
                  Fechar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}