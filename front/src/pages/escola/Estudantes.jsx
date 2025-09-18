import React, { useState } from 'react';

export default function Estudantes() {
  // Dados de exemplo para a listagem (30 estudantes)
  const [students] = useState([
    {
      id: 1,
      name: "Ana Silva",
      type: "aluno",
      email: "ana.silva@email.com",
      classe: "10ª Classe",
      nivel: "Nível 2",
      turma: "A"
    },
    {
      id: 2,
      name: "Bruno Santos",
      type: "aluno",
      email: "bruno.santos@email.com",
      classe: "11ª Classe",
      nivel: "Nível 3",
      turma: "B"
    },
    {
      id: 3,
      name: "Carla Ferreira",
      type: "aluno",
      email: "carla.ferreira@email.com",
      classe: "9ª Classe",
      nivel: "Nível 1",
      turma: "C"
    },
    {
      id: 4,
      name: "Daniel Costa",
      type: "aluno",
      email: "daniel.costa@email.com",
      classe: "12ª Classe",
      nivel: "Nível 4",
      turma: "A"
    },
    {
      id: 5,
      name: "Eva Rodrigues",
      type: "aluno",
      email: "eva.rodrigues@email.com",
      classe: "8ª Classe",
      nivel: "Nível 2",
      turma: "B"
    },
    {
      id: 6,
      name: "Fábio Martins",
      type: "aluno",
      email: "fabio.martins@email.com",
      classe: "10ª Classe",
      nivel: "Nível 3",
      turma: "C"
    },
    {
      id: 7,
      name: "Gabriela Oliveira",
      type: "aluno",
      email: "gabriela.oliveira@email.com",
      classe: "7ª Classe",
      nivel: "Nível 1",
      turma: "A"
    },
    {
      id: 8,
      name: "Hélder Pereira",
      type: "aluno",
      email: "helder.pereira@email.com",
      classe: "11ª Classe",
      nivel: "Nível 2",
      turma: "B"
    },
    {
      id: 9,
      name: "Inês Gomes",
      type: "aluno",
      email: "ines.gomes@email.com",
      classe: "6ª Classe",
      nivel: "Nível 1",
      turma: "C"
    },
    {
      id: 10,
      name: "João Lopes",
      type: "aluno",
      email: "joao.lopes@email.com",
      classe: "12ª Classe",
      nivel: "Nível 4",
      turma: "A"
    },
    {
      id: 11,
      name: "Kelly Sousa",
      type: "aluno",
      email: "kelly.sousa@email.com",
      classe: "5ª Classe",
      nivel: "Nível 1",
      turma: "B"
    },
    {
      id: 12,
      name: "Luís Fernandes",
      type: "aluno",
      email: "luis.fernandes@email.com",
      classe: "10ª Classe",
      nivel: "Nível 2",
      turma: "C"
    },
    {
      id: 13,
      name: "Marta Dias",
      type: "aluno",
      email: "marta.dias@email.com",
      classe: "9ª Classe",
      nivel: "Nível 3",
      turma: "A"
    },
    {
      id: 14,
      name: "Nuno Almeida",
      type: "aluno",
      email: "nuno.almeida@email.com",
      classe: "4ª Classe",
      nivel: "Nível 1",
      turma: "B"
    },
    {
      id: 15,
      name: "Olívia Marques",
      type: "aluno",
      email: "olivia.marques@email.com",
      classe: "8ª Classe",
      nivel: "Nível 2",
      turma: "C"
    },
    {
      id: 16,
      name: "Paulo Teixeira",
      type: "aluno",
      email: "paulo.teixeira@email.com",
      classe: "11ª Classe",
      nivel: "Nível 3",
      turma: "A"
    },
    {
      id: 17,
      name: "Rita Coelho",
      type: "aluno",
      email: "rita.coelho@email.com",
      classe: "7ª Classe",
      nivel: "Nível 1",
      turma: "B"
    },
    {
      id: 18,
      name: "Sérgio Rocha",
      type: "aluno",
      email: "sergio.rocha@email.com",
      classe: "3ª Classe",
      nivel: "Nível 1",
      turma: "C"
    },
    {
      id: 19,
      name: "Tatiana Faria",
      type: "aluno",
      email: "tatiana.faria@email.com",
      classe: "12ª Classe",
      nivel: "Nível 4",
      turma: "A"
    },
    {
      id: 20,
      name: "Ulisses Matos",
      type: "aluno",
      email: "ulisses.matos@email.com",
      classe: "10ª Classe",
      nivel: "Nível 2",
      turma: "B"
    },
    {
      id: 21,
      name: "Vera António",
      type: "aluno",
      email: "vera.antonio@email.com",
      classe: "9ª Classe",
      nivel: "Nível 3",
      turma: "C"
    },
    {
      id: 22,
      name: "Wilson Gomes",
      type: "aluno",
      email: "wilson.gomes@email.com",
      classe: "2ª Classe",
      nivel: "Nível 1",
      turma: "A"
    },
    {
      id: 23,
      name: "Xana Silva",
      type: "aluno",
      email: "xana.silva@email.com",
      classe: "11ª Classe",
      nivel: "Nível 3",
      turma: "B"
    },
    {
      id: 24,
      name: "Yara Santos",
      type: "aluno",
      email: "yara.santos@email.com",
      classe: "6ª Classe",
      nivel: "Nível 1",
      turma: "C"
    },
    {
      id: 25,
      name: "Zacarias Ferreira",
      type: "aluno",
      email: "zacarias.ferreira@email.com",
      classe: "8ª Classe",
      nivel: "Nível 2",
      turma: "A"
    },
    {
      id: 26,
      name: "Alice Costa",
      type: "aluno",
      email: "alice.costa@email.com",
      classe: "1ª Classe",
      nivel: "Nível 1",
      turma: "B"
    },
    {
      id: 27,
      name: "Bernardo Rodrigues",
      type: "aluno",
      email: "bernardo.rodrigues@email.com",
      classe: "10ª Classe",
      nivel: "Nível 2",
      turma: "C"
    },
    {
      id: 28,
      name: "Clara Martins",
      type: "aluno",
      email: "clara.martins@email.com",
      classe: "12ª Classe",
      nivel: "Nível 4",
      turma: "A"
    },
    {
      id: 29,
      name: "David Oliveira",
      type: "aluno",
      email: "david.oliveira@email.com",
      classe: "5ª Classe",
      nivel: "Nível 1",
      turma: "B"
    },
    {
      id: 30,
      name: "Elisa Pereira",
      type: "aluno",
      email: "elisa.pereira@email.com",
      classe: "7ª Classe",
      nivel: "Nível 1",
      turma: "C"
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterClasse, setFilterClasse] = useState('');
  const [filterTurma, setFilterTurma] = useState('');

  // Filtrar estudantes
  const filteredStudents = students.filter(student => 
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (filterClasse === '' || student.classe === filterClasse) &&
    (filterTurma === '' || student.turma === filterTurma)
  );

  // Obter classes únicas para o filtro
  const classesUnicas = [...new Set(students.map(student => student.classe))].sort();
  
  // Obter turmas únicas para o filtro
  const turmasUnicas = [...new Set(students.map(student => student.turma))].sort();

  // Contar estudantes por classe
  const countByClass = {};
  students.forEach(student => {
    countByClass[student.classe] = (countByClass[student.classe] || 0) + 1;
  });

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-6">Estudantes Cadastrados</h1>
          
          {/* Filtros e busca */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Buscar por nome</label>
              <input
                type="text"
                placeholder="Digite o nome do estudante..."
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Filtrar por classe</label>
              <select
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={filterClasse}
                onChange={(e) => setFilterClasse(e.target.value)}
              >
                <option value="">Todas as classes</option>
                {classesUnicas.map(classe => (
                  <option key={classe} value={classe}>{classe}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Filtrar por turma</label>
              <select
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={filterTurma}
                onChange={(e) => setFilterTurma(e.target.value)}
              >
                <option value="">Todas as turmas</option>
                {turmasUnicas.map(turma => (
                  <option key={turma} value={turma}>Turma {turma}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Estatísticas */}
          <div className="bg-blue-50 p-4 rounded-lg mb-6">
            <h2 className="text-lg font-semibold text-blue-800 mb-3">Distribuição por Classe</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {Object.entries(countByClass).map(([classe, count]) => (
                <div key={classe} className="text-center bg-white p-3 rounded-lg shadow-sm">
                  <p className="text-xl font-bold text-blue-700">{count}</p>
                  <p className="text-sm text-blue-600">{classe}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-3 border-t border-blue-200">
              <p className="text-center text-blue-700 font-medium">
                Total de Estudantes: {students.length}
              </p>
            </div>
          </div>

          {/* Lista de estudantes */}
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nome</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Classe</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Turma</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nível</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredStudents.map(student => (
                  <tr key={student.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                            <span className="text-green-600 font-medium">
                              {student.name.split(' ').map(n => n[0]).join('')}
                            </span>
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{student.name}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.email}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="px-2 py-1 text-xs rounded-full bg-blue-100 text-blue-800">
                        {student.classe}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <span className="px-2 py-1 text-xs rounded-full bg-purple-100 text-purple-800">
                        Turma {student.turma}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        student.nivel === 'Nível 4' ? 'bg-purple-100 text-purple-800' :
                        student.nivel === 'Nível 3' ? 'bg-blue-100 text-blue-800' :
                        student.nivel === 'Nível 2' ? 'bg-green-100 text-green-800' :
                        'bg-yellow-100 text-yellow-800'
                      }`}>
                        {student.nivel}
                      </span>
                    </td>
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
          {filteredStudents.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-500">Nenhum estudante encontrado com os filtros aplicados.</p>
            </div>
          )}

          {/* Paginação */}
          <div className="mt-6 flex justify-between items-center">
            <div className="text-sm text-gray-500">
              Mostrando {filteredStudents.length} de {students.length} estudantes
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