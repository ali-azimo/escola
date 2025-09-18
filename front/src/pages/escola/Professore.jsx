import React, { useState } from 'react';

export default function Professores() {
  // Dados de exemplo para a listagem
  const [users] = useState([
    // Professores (15)
    {
      id: 1,
      name: "Carlos Silva",
      type: "professor",
      email: "carlos@email.com",
      formacao: "Licenciado",
      classe: "10ª Classe",
      nivel: "Nível 2"
    },
    {
      id: 2,
      name: "Marta Pereira",
      type: "professor",
      email: "marta@email.com",
      formacao: "Mestrado",
      classe: "12ª Classe",
      nivel: "Nível 3"
    },
    {
      id: 3,
      name: "José António",
      type: "professor",
      email: "jose@email.com",
      formacao: "Técnico Médio",
      classe: "7ª Classe",
      nivel: "Nível 1"
    },
    {
      id: 4,
      name: "Paula Fernandes",
      type: "professor",
      email: "paula@email.com",
      formacao: "Doutorado",
      classe: "11ª Classe",
      nivel: "Nível 4"
    },
    {
      id: 5,
      name: "Rui Matos",
      type: "professor",
      email: "rui@email.com",
      formacao: "Licenciado",
      classe: "9ª Classe",
      nivel: "Nível 2"
    },
    {
      id: 6,
      name: "Helena Gomes",
      type: "professor",
      email: "helena@email.com",
      formacao: "Mestrado",
      classe: "8ª Classe",
      nivel: "Nível 3"
    },
    {
      id: 7,
      name: "Tiago Rocha",
      type: "professor",
      email: "tiago@email.com",
      formacao: "Técnico Médio",
      classe: "5ª Classe",
      nivel: "Nível 1"
    },
    {
      id: 8,
      name: "Sofia Dias",
      type: "professor",
      email: "sofia@email.com",
      formacao: "Licenciado",
      classe: "6ª Classe",
      nivel: "Nível 2"
    },
    {
      id: 9,
      name: "Pedro Marques",
      type: "professor",
      email: "pedro@email.com",
      formacao: "Mestrado",
      classe: "12ª Classe",
      nivel: "Nível 3"
    },
    {
      id: 10,
      name: "Carla Lopes",
      type: "professor",
      email: "carla@email.com",
      formacao: "Doutorado",
      classe: "11ª Classe",
      nivel: "Nível 4"
    },
    {
      id: 11,
      name: "André Faria",
      type: "professor",
      email: "andre@email.com",
      formacao: "Técnico Médio",
      classe: "4ª Classe",
      nivel: "Nível 1"
    },
    {
      id: 12,
      name: "Inês Almeida",
      type: "professor",
      email: "ines@email.com",
      formacao: "Licenciado",
      classe: "9ª Classe",
      nivel: "Nível 2"
    },
    {
      id: 13,
      name: "João Sousa",
      type: "professor",
      email: "joao@email.com",
      formacao: "Mestrado",
      classe: "10ª Classe",
      nivel: "Nível 3"
    },
    {
      id: 14,
      name: "Sandra Coelho",
      type: "professor",
      email: "sandra@email.com",
      formacao: "Licenciado",
      classe: "7ª Classe",
      nivel: "Nível 2"
    },
    {
      id: 15,
      name: "Miguel Teixeira",
      type: "professor",
      email: "miguel@email.com",
      formacao: "Doutorado",
      classe: "12ª Classe",
      nivel: "Nível 4"
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterFormacao, setFilterFormacao] = useState('');

  // Filtrar professores
  const filteredTeachers = users.filter(teacher => 
    teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (filterFormacao === '' || teacher.formacao === filterFormacao)
  );

  // Obter formações únicas para o filtro
  const formacoesUnicas = [...new Set(users.map(teacher => teacher.formacao))];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">Professores Cadastrados</h1>
          
          {/* Filtros e busca */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Buscar por nome</label>
              <input
                type="text"
                placeholder="Digite o nome do professor..."
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Filtrar por formação</label>
              <select
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={filterFormacao}
                onChange={(e) => setFilterFormacao(e.target.value)}
              >
                <option value="">Todas as formações</option>
                {formacoesUnicas.map(formacao => (
                  <option key={formacao} value={formacao}>{formacao}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Estatísticas */}
          <div className="bg-blue-50 p-4 rounded-lg mb-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-blue-700">{users.length}</p>
                <p className="text-sm text-blue-600">Total de Professores</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-green-700">{users.filter(t => t.formacao === 'Licenciado').length}</p>
                <p className="text-sm text-green-600">Licenciados</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-purple-700">{users.filter(t => t.formacao === 'Mestrado').length}</p>
                <p className="text-sm text-purple-600">Mestrados</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-yellow-700">{users.filter(t => t.formacao === 'Doutorado').length}</p>
                <p className="text-sm text-yellow-600">Doutorados</p>
              </div>
            </div>
          </div>

          {/* Lista de professores */}
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nome</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Formação</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Classe</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nível</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredTeachers.map(teacher => (
                  <tr key={teacher.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                            <span className="text-blue-600 font-medium">
                              {teacher.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{teacher.name}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{teacher.email}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        teacher.formacao === 'Doutorado' ? 'bg-purple-100 text-purple-800' :
                        teacher.formacao === 'Mestrado' ? 'bg-blue-100 text-blue-800' :
                        teacher.formacao === 'Licenciado' ? 'bg-green-100 text-green-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {teacher.formacao}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{teacher.classe}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{teacher.nivel}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button className="text-blue-600 hover:text-blue-900">
                          Editar
                        </button>
                        <button className="text-red-600 hover:text-red-900">
                          Remover
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mensagem quando não há resultados */}
          {filteredTeachers.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-500">Nenhum professor encontrado com os filtros aplicados.</p>
            </div>
          )}

          {/* Paginação (se necessário no futuro) */}
          <div className="mt-6 flex justify-between items-center">
            <div className="text-sm text-gray-500">
              Mostrando {filteredTeachers.length} de {users.length} professores
            </div>
            <div className="flex space-x-2">
              <button className="px-3 py-1 border rounded-md text-sm font-medium text-gray-500 hover:bg-gray-50">
                Anterior
              </button>
              <button className="px-3 py-1 border rounded-md text-sm font-medium text-blue-600 border-blue-600 bg-blue-50">
                1
              </button>
              <button className="px-3 py-1 border rounded-md text-sm font-medium text-gray-500 hover:bg-gray-50">
                Próximo
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}