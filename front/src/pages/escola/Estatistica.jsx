import React from 'react';

export default function Estatistica() {
  // Dados fictícios para as estatísticas
  const estatisticas = {
    totalProfessores: 45,
    totalAlunos: 1250,
    totalTurmas: 38,
    totalDisciplinas: 18,
    taxaAprovacao: 87,
    alunosPorTurma: 33,
    professoresPorDisciplina: 2.5,
    matriculasEsteAno: 325
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard Estatístico</h1>
        
        {/* Cards de Estatísticas Principais */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Card 1: Total de Professores */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-blue-100 mr-4">
                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Total de Professores</p>
                <p className="text-2xl font-bold text-gray-800">{estatisticas.totalProfessores}</p>
              </div>
            </div>
            <div className="mt-4">
              <div className="flex items-center text-sm text-green-600">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
                </svg>
                <span>+5% desde o último mês</span>
              </div>
            </div>
          </div>

          {/* Card 2: Total de Alunos */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-green-100 mr-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path>
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Total de Alunos</p>
                <p className="text-2xl font-bold text-gray-800">{estatisticas.totalAlunos.toLocaleString()}</p>
              </div>
            </div>
            <div className="mt-4">
              <div className="flex items-center text-sm text-green-600">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
                </svg>
                <span>+12% desde o último ano</span>
              </div>
            </div>
          </div>

          {/* Card 3: Taxa de Aprovação */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-purple-100 mr-4">
                <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Taxa de Aprovação</p>
                <p className="text-2xl font-bold text-gray-800">{estatisticas.taxaAprovacao}%</p>
              </div>
            </div>
            <div className="mt-4">
              <div className="flex items-center text-sm text-green-600">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
                </svg>
                <span>+3% desde o último semestre</span>
              </div>
            </div>
          </div>

          {/* Card 4: Matrículas Este Ano */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="p-3 rounded-full bg-yellow-100 mr-4">
                <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"></path>
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Matrículas Este Ano</p>
                <p className="text-2xl font-bold text-gray-800">{estatisticas.matriculasEsteAno}</p>
              </div>
            </div>
            <div className="mt-4">
              <div className="flex items-center text-sm text-green-600">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path>
                </svg>
                <span>+15% em relação ao ano passado</span>
              </div>
            </div>
          </div>
        </div>

        {/* Gráficos e Estatísticas Detalhadas */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Distribuição por Classe */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Distribuição de Alunos por Classe</h2>
            <div className="space-y-3">
              {[
                { classe: '12ª Classe', alunos: 180, percentual: 14.4 },
                { classe: '11ª Classe', alunos: 175, percentual: 14.0 },
                { classe: '10ª Classe', alunos: 210, percentual: 16.8 },
                { classe: '9ª Classe', alunos: 195, percentual: 15.6 },
                { classe: '8ª Classe', alunos: 165, percentual: 13.2 },
                { classe: '7ª Classe', alunos: 155, percentual: 12.4 },
                { classe: '6ª Classe', alunos: 90, percentual: 7.2 },
                { classe: '5ª Classe', alunos: 80, percentual: 6.4 },
              ].map((item, index) => (
                <div key={index} className="flex items-center">
                  <div className="w-24 text-sm text-gray-600">{item.classe}</div>
                  <div className="flex-1 h-4 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-500 rounded-full" 
                      style={{ width: `${item.percentual}%` }}
                    ></div>
                  </div>
                  <div className="w-16 text-right text-sm font-medium text-gray-700">{item.alunos}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Distribuição por Disciplina */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Professores por Área de Ensino</h2>
            <div className="space-y-3">
              {[
                { disciplina: 'Matemática', professores: 8 },
                { disciplina: 'Língua Portuguesa', professores: 7 },
                { disciplina: 'Física', professores: 5 },
                { disciplina: 'Química', professores: 4 },
                { disciplina: 'Biologia', professores: 4 },
                { disciplina: 'História', professores: 5 },
                { disciplina: 'Geografia', professores: 4 },
                { disciplina: 'Inglês', professores: 4 },
                { disciplina: 'Educação Física', professores: 4 },
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">{item.disciplina}</span>
                  <span className="text-sm font-medium text-gray-800">{item.professores} professores</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Estatísticas de Turmas */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Estatísticas de Turmas</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <p className="text-3xl font-bold text-blue-700">{estatisticas.totalTurmas}</p>
              <p className="text-sm text-blue-600">Total de Turmas</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <p className="text-3xl font-bold text-green-700">{estatisticas.alunosPorTurma}</p>
              <p className="text-sm text-green-600">Média de Alunos por Turma</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <p className="text-3xl font-bold text-purple-700">{estatisticas.professoresPorDisciplina}</p>
              <p className="text-sm text-purple-600">Professores por Disciplina</p>
            </div>
          </div>
        </div>

        {/* Previsão para o Próximo Ano */}
        <div className="bg-white rounded-lg shadow-md p-6 mt-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Previsão para o Próximo Ano Letivo</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-md font-medium text-gray-700 mb-2">Projeção de Matrículas</h3>
              <div className="flex items-center">
                <div className="flex-1 bg-gray-200 rounded-full h-4">
                  <div className="bg-green-500 h-4 rounded-full" style={{ width: '75%' }}></div>
                </div>
                <span className="ml-3 text-sm font-medium text-gray-700">+15%</span>
              </div>
              <p className="text-sm text-gray-600 mt-2">Expectativa de 375 novas matrículas</p>
            </div>
            <div>
              <h3 className="text-md font-medium text-gray-700 mb-2">Necessidade de Professores</h3>
              <div className="flex items-center">
                <div className="flex-1 bg-gray-200 rounded-full h-4">
                  <div className="bg-blue-500 h-4 rounded-full" style={{ width: '40%' }}></div>
                </div>
                <span className="ml-3 text-sm font-medium text-gray-700">+8</span>
              </div>
              <p className="text-sm text-gray-600 mt-2">Previsão de contratação de 8 novos professores</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}