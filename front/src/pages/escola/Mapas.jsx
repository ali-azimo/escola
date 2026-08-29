import React, { useEffect, useState } from "react";
import MapMoz from "../../components/MapMoz.jsx";
import { FaMapMarkerAlt, FaSearch } from "react-icons/fa";

export default function Mapas() {
  const [escolas, setEscolas] = useState([]);
  const [escolaId, setEscolaId] = useState("");
  const [endereco, setEndereco] = useState("Maputo, Moçambique");
  const [busca, setBusca] = useState("");

  useEffect(() => {
    fetch("/api/escolas", { credentials: "include" })
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        setEscolas(Array.isArray(data) ? data : []);
      })
      .catch(() => {});
  }, []);

  const selecionarEscola = (e) => {
    const id = e.target.value;
    setEscolaId(id);
    const esc = escolas.find((s) => String(s.id) === id);
    if (esc) {
      const local = [esc.provincia?.nome, esc.provincia?.distrito, esc.provincia?.bairro]
        .filter(Boolean)
        .join(", ");
      setEndereco(local || esc.nome);
    }
  };

  const pesquisar = (e) => {
    e.preventDefault();
    if (busca.trim()) setEndereco(busca.trim());
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-800 mb-2">Mapa das Escolas</h2>
      <p className="text-sm text-gray-500 mb-6">
        Localize escolas, distritos e bairros através do Google Maps.
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <FaMapMarkerAlt className="text-blue-500" /> Escolas registadas
            </h3>
            {escolas.length === 0 ? (
              <p className="text-sm text-gray-500">Nenhuma escola disponível. Registe escolas na secção Escolas.</p>
            ) : (
              <select value={escolaId} onChange={selecionarEscola}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-white focus:ring-2 focus:ring-blue-500 outline-none">
                <option value="">Selecionar escola...</option>
                {escolas.map((esc) => (
                  <option key={esc.id} value={esc.id}>{esc.nome}</option>
                ))}
              </select>
            )}
            <div className="mt-4 border-t pt-4">
              <p className="text-sm text-gray-500 mb-1">Endereço atual:</p>
              <p className="font-medium text-gray-800">{endereco}</p>
            </div>
          </div>

          <form onSubmit={pesquisar} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h3 className="font-semibold text-gray-800 mb-4">Pesquisar endereço</h3>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaSearch className="text-gray-400" />
              </div>
              <input
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="Ex.: Beira, Sofala"
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>
            <button type="submit" className="mt-3 w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
              Localizar
            </button>
          </form>
        </div>

        <div className="lg:col-span-2">
          <MapMoz address={endereco} />
        </div>
      </div>
    </div>
  );
}