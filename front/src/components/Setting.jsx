import React, { useState } from "react";
import { FaCog, FaEnvelope, FaSave } from "react-icons/fa";

export default function Setting({ titulo = "Configurações" }) {
  const [form, setForm] = useState({ email: "" });
  const [message, setMessage] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("Preferências guardadas. Para alterar a palavra-passe/email use a página Perfil.");
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">{titulo}</h2>

      <div className="grid gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h3 className="font-semibold text-gray-800 mb-1 flex items-center gap-2">
            <FaCog /> Preferências do sistema
          </h3>
          <p className="text-sm text-gray-500 mb-4">
            Em breve será possível configurar notificações, idioma e temas. Por agora pode guardar o email institucional predefinido.
          </p>

          {message && <div className="mb-4 rounded-xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-700">{message}</div>}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <FaEnvelope className="inline mr-1" /> Email institucional
              </label>
              <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="seu.email@escola.com"
                className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>

            <button type="submit"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              <FaSave /> Guardar
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}