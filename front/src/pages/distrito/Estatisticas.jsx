import React, { useState, useEffect } from 'react';
import {
  FaSearch,
  FaFilter,
  FaPlus,
  FaEdit,
  FaTrash,
  FaEye,
  FaChalkboardTeacher,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaSchool,
  FaUserGraduate,
  FaSort,
  FaSortUp,
  FaSortDown
} from 'react-icons/fa';

const Professores = () => {
  const [professores, setProfessores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterEscola, setFilterEscola] = useState('');
  const [filterDisciplina, setFilterDisciplina] = useState('');
  const [sortField, setSortField] = useState('nome');
  const [sortDirection, setSortDirection] = useState('asc');
  const [selectedProfessor, setSelectedProfessor] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Dados mockados para professores
  const mockProfessores = [
    {
      id: 1,
      nome: "Maria Silva",
      email: "maria.silva@escola.pt",
      telefone: "+351 912 345 678",
      escola: "Escola Secundária Central",
      disciplina: "Matemática",
      turmas: ["10ºA", "11ºB"],
      anosExperiencia: 12,
      formacao: "Mestrado em Matemática",
      estado: "Ativo"
    },
    {
      id: 2,
      nome: "João Santos",
      email: "joao.santos@escola.pt",
      telefone: "+351 913 456 789",
      escola: "Escola Básica do Norte",
      disciplina: "Português",
      turmas: ["8ºA", "8ºB", "9ºC"],
      anosExperiencia: 8,
      formacao: "Licenciatura em Línguas",
      estado: "Ativo"
    },
    {
      id: 3,
      nome: "Ana Costa",
      email: "ana.costa@escola.pt",
      telefone: "+351 914 567 890",
      escola: "Escola Secundária Central",
      disciplina: "História",
      turmas: ["10ºB", "11ºA", "12ºC"],
      anosExperiencia: 15,
      formacao: "Doutoramento em História",
      estado: "Ativo"
    },
    {
      id: 4,
      nome: "Carlos Mendes",
      email: "carlos.mendes@escola.pt",
      telefone: "+351 915 678 901",
      escola: "Escola Básica do Sul",
      disciplina: "Ciências",
      turmas: ["7ºA", "7ºB", "8ºC"],
      anosExperiencia: 5,
      formacao: "Mestrado em Biologia",
      estado: "Ativo"
    },
    {
      id: 5,
      nome: "Sofia Rodrigues",
      email: "sofia.rodrigues@escola.pt",
      telefone: "+351 916 789 012",
      escola: "Escola Secundária Central",
      disciplina: "Inglês",
      turmas: ["9ºA", "10ºC", "11ºA"],
      anosExperiencia: 10,
      formacao: "Licenciatura em Línguas",
      estado: "Licença"
    },
    {
      id: 6,
      nome: "Pedro Almeida",
      email: "pedro.almeida@escola.pt",
      telefone: "+351 917 890 123",
      escola: "Escola Básica do Norte",
      disciplina: "Educação Física",
      turmas: ["5ºA", "6ºB", "7ºC", "8ºA"],
      anosExperiencia: 7,
      formacao: "Licenciatura em Educação Física",
      estado: "Ativo"
    },
    {
      id: 7,
      nome: "Inês Ferreira",
      email: "ines.ferreira@escola.pt",
      telefone: "+351 918 901 234",
      escola: "Escola Básica do Sul",
      disciplina: "Geografia",
      turmas: ["7ºA", "8ºB", "9ºC"],
      anosExperiencia: 9,
      formacao: "Mestrado em Geografia",
      estado: "Ativo"
    },
    {
      id: 8,
      nome: "Miguel Oliveira",
      email: "miguel.oliveira@escola.pt",
      telefone: "+351 919 012 345",
      escola: "Escola Secundária Central",
      disciplina: "Física e Química",
      turmas: ["10ºA", "11ºB", "12ºA"],
      anosExperiencia: 11,
      formacao: "Doutoramento em Química",
      estado: "Ativo"
    }
  ];

  // Lista de escolas e disciplinas para filtros
  const escolas = [...new Set(mockProfessores.map(p => p.escola))];
  const disciplinas = [...new Set(mockProfessores.map(p => p.disciplina))];

  useEffect(() => {
    // Simular carregamento de dados
    setTimeout(() => {
      setProfessores(mockProfessores);
      setLoading(false);
    }, 1000);
  }, []);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const filteredProfessores = professores
    .filter(professor => 
      professor.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      professor.disciplina.toLowerCase().includes(searchTerm.toLowerCase()) ||
      professor.escola.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .filter(professor => 
      filterEscola ? professor.escola === filterEscola : true
    )
    .filter(professor => 
      filterDisciplina ? professor.disciplina === filterDisciplina : true
    )
    .sort((a, b) => {
      const modifier = sortDirection === 'asc' ? 1 : -1;
      if (a[sortField] < b[sortField]) return -1 * modifier;
      if (a[sortField] > b[sortField]) return 1 * modifier;
      return 0;
    });

  const handleViewProfessor = (professor) => {
    setSelectedProfessor(professor);
    setShowModal(true);
  };

  const getSortIcon = (field) => {
    if (sortField !== field) return <FaSort className="ml-1 opacity-50" />;
    return sortDirection === 'asc' ? 
      <FaSortUp className="ml-1" /> : 
      <FaSortDown className="ml-1" />;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="p-6">
      {/* Cabeçalho */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Gestão de Professores</h1>
          <p className="text-gray-600">Total: {filteredProfessores.length} professores</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2">
          <FaPlus /> Adicionar Professor
        </button>
      </div>

      {/* Filtros e Pesquisa */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FaSearch className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Pesquisar..."
              className="pl-10 pr-4 py-2 w-full rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <select
            className="px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            value={filterEscola}
            onChange={(e) => setFilterEscola(e.target.value)}
          >
            <option value="">Todas as escolas</option>
            {escolas.map(escola => (
              <option key={escola} value={escola}>{escola}</option>
            ))}
          </select>

          <select
            className="px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            value={filterDisciplina}
            onChange={(e) => setFilterDisciplina(e.target.value)}
          >
            <option value="">Todas as disciplinas</option>
            {disciplinas.map(disciplina => (
              <option key={disciplina} value={disciplina}>{disciplina}</option>
            ))}
          </select>

          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2">
            <FaFilter /> Mais Filtros
          </button>
        </div>
      </div>

      {/* Tabela de Professores */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  onClick={() => handleSort('nome')}
                >
                  <div className="flex items-center">
                    Professor
                    {getSortIcon('nome')}
                  </div>
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  onClick={() => handleSort('disciplina')}
                >
                  <div className="flex items-center">
                    Disciplina
                    {getSortIcon('disciplina')}
                  </div>
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  onClick={() => handleSort('escola')}
                >
                  <div className="flex items-center">
                    Escola
                    {getSortIcon('escola')}
                  </div>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Turmas
                </th>
                <th 
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  onClick={() => handleSort('anosExperiencia')}
                >
                  <div className="flex items-center">
                    Experiência
                    {getSortIcon('anosExperiencia')}
                  </div>
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Estado
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredProfessores.map((professor) => (
                <tr key={professor.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                        <FaChalkboardTeacher className="text-blue-600" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{professor.nome}</div>
                        <div className="text-sm text-gray-500 flex items-center gap-1">
                          <FaEnvelope className="text-xs" />
                          {professor.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                      {professor.disciplina}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{professor.escola}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-wrap gap-1">
                      {professor.turmas.map(turma => (
                        <span key={turma} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
                          {turma}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {professor.anosExperiencia} anos
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      professor.estado === 'Ativo' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {professor.estado}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleViewProfessor(professor)}
                        className="text-blue-600 hover:text-blue-900"
                        title="Ver detalhes"
                      >
                        <FaEye />
                      </button>
                      <button
                        className="text-green-600 hover:text-green-900"
                        title="Editar"
                      >
                        <FaEdit />
                      </button>
                      <button
                        className="text-red-600 hover:text-red-900"
                        title="Eliminar"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredProfessores.length === 0 && (
          <div className="text-center py-12">
            <FaChalkboardTeacher className="mx-auto text-4xl text-gray-300 mb-4" />
            <p className="text-gray-500">Nenhum professor encontrado</p>
          </div>
        )}
      </div>

      {/* Modal de Detalhes */}
      {showModal && selectedProfessor && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-800">Detalhes do Professor</h2>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ×
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                    <FaChalkboardTeacher className="text-blue-600 text-2xl" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-800">{selectedProfessor.nome}</h3>
                    <p className="text-blue-600">{selectedProfessor.disciplina}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <FaSchool className="text-gray-400" />
                    <span>{selectedProfessor.escola}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <FaEnvelope className="text-gray-400" />
                    <span>{selectedProfessor.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <FaPhone className="text-gray-400" />
                    <span>{selectedProfessor.telefone}</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Informações Profissionais</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Anos de Experiência:</span>
                      <span className="font-medium">{selectedProfessor.anosExperiencia} anos</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Formação:</span>
                      <span className="font-medium text-right">{selectedProfessor.formacao}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Estado:</span>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        selectedProfessor.estado === 'Ativo' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {selectedProfessor.estado}
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-800 mb-3">Turmas Atribuídas</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProfessor.turmas.map(turma => (
                      <span key={turma} className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                        {turma}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  Fechar
                </button>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  Editar Perfil
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Professores;