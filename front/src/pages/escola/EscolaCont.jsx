import React, { useState, useEffect } from 'react';

const GestaoEscolar = () => {
  const [activeTab, setActiveTab] = useState('professor');
  const [activeFilter, setActiveFilter] = useState('all');
  const [userData, setUserData] = useState({
    school: "Escola Secundária da Matola",
    province: "Maputo",
    district: "Matola",
    neighborhood: "Machava"
  });

  // Dados de exemplo para a listagem
const [users, setUsers] = useState([
  // Professores (15) - já estavam bons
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
  // ... mantém os outros professores até id: 15

  // Estudantes (100)
  ...[
    "Ana Matos", "Bruno Silva", "Carolina Mendes", "Daniel Pereira", "Eduarda Costa",
    "Fábio Gomes", "Gabriela Lopes", "Henrique Rocha", "Inês Dias", "João Matos",
    "Larissa Faria", "Miguel Fernandes", "Nádia Marques", "Oscar Almeida", "Patrícia Correia",
    "Rui Barros", "Sofia Cardoso", "Tiago Sousa", "Vanessa Teixeira", "Wilson Monteiro",
    "Yara Neves", "Zé Duarte", "Alice Ribeiro", "Bernardo Pires", "Catarina Nunes",
    "David Tavares", "Eva Simões", "Francisco Carvalho", "Graça Pinto", "Hugo Martins",
    "Isabel Lourenço", "Jorge Morais", "Kelly Batista", "Leandro Ramos", "Mariana Vaz",
    "Nuno Loureiro", "Olga Freitas", "Paulo Vieira", "Rosa Matias", "Samuel Peixoto",
    "Tatiana Braga", "Ulisses Ferreira", "Vera Campos", "Walter Fonseca", "Xavier Guedes",
    "Yasmin Amaral", "Zulmira Castro", "Ângelo Moreira", "Beatriz Azevedo", "Cristina Henriques",
    "Diogo Valente", "Elisa Pimentel", "Fernando Cunha", "Guilherme Serra", "Helena Matos",
    "Ivone Brito", "Joana Paiva", "Kevin Simão", "Leonor Meireles", "Manuel Correia",
    "Nélson Furtado", "Odete Varela", "Pedro Carvalho", "Quésia Oliveira", "Ricardo Matos",
    "Sílvia Coelho", "Tomás Barreto", "Ursula Vieira", "Vitória Costa", "Wellington Rocha",
    "Ximena Duarte", "Yuri Macedo", "Zilda Fernandes", "Adriano Pinto", "Bruna Figueiredo",
    "Cláudio Esteves", "Débora Moreira", "Emanuel Pina", "Filipa Mendes", "Gonçalo Lemos",
    "Helder Cardoso", "Ivana Sequeira", "João Paulo Santos", "Kátia Moreira", "Leonardo Lopes",
    "Mafalda Ribeiro", "Natália Sousa", "Orlando Paixão", "Priscila Araújo", "Quintino Garcia",
    "Raquel Pina", "Sandro Dias", "Teresa Carvalho", "Urbano Marques", "Valter Fernandes",
    "Wesley Castro", "Xuxa Monteiro", "Yolanda Silva", "Zito Fonseca", "Ângela Rocha"
  ].map((nome, i) => ({
    id: 16 + i,
    name: nome,
    type: "aluno",
    email: `${nome.toLowerCase().replace(" ", ".")}@email.com`,
    formacao: "",
    classe: `${(i % 12) + 1}ª Classe`,
    nivel: `Nível ${(i % 4) + 1}`
  })),

  // Pais / Responsáveis (20)
  ...[
    "António Ramos", "Benedita Costa", "Cristiano Gomes", "Dulce Faria", "Eduardo Pina",
    "Fernanda Sousa", "Gilberto Dias", "Helena Rocha", "Ismael Pereira", "Jacinta Lopes",
    "Luís Matos", "Margarida Vieira", "Norberto Cardoso", "Olívia Simões", "Paulo Teixeira",
    "Quitéria Duarte", "Rogério Fernandes", "Susana Almeida", "Tomé Correia", "Vitória Matias"
  ].map((nome, i) => ({
    id: 116 + i,
    name: nome,
    type: "pai",
    email: `${nome.toLowerCase().replace(" ", ".")}@email.com`,
    formacao: "",
    classe: "",
    nivel: ""
  }))
]);


  // Estados para os formulários
  const [professorForm, setProfessorForm] = useState({
    username: '',
    email: '',
    password: '',
    genero: 'male',
    phone: '',
    formacao: '',
    classe: '',
    nivel: '',
    ano_letivo: ''
  });

  const [alunoForm, setAlunoForm] = useState({
    username: '',
    email: '',
    password: '',
    genero: 'male',
    phone: '',
    classe: '',
    nivel: '',
    ano_letivo: ''
  });

  const [paiForm, setPaiForm] = useState({
    username: '',
    email: '',
    password: '',
    genero: 'male',
    phone: ''
  });

  // Manipuladores de alteração dos formulários
  const handleProfessorChange = (e) => {
    const { name, value } = e.target;
    setProfessorForm(prev => ({ ...prev, [name]: value }));
  };

  const handleAlunoChange = (e) => {
    const { name, value } = e.target;
    setAlunoForm(prev => ({ ...prev, [name]: value }));
  };

  const handlePaiChange = (e) => {
    const { name, value } = e.target;
    setPaiForm(prev => ({ ...prev, [name]: value }));
  };

  // Manipuladores de envio dos formulários
  const handleProfessorSubmit = (e) => {
    e.preventDefault();
    // Aqui você faria a chamada para a API
    alert('Professor cadastrado com sucesso!');
    setProfessorForm({
      username: '',
      email: '',
      password: '',
      genero: 'male',
      phone: '',
      formacao: '',
      classe: '',
      nivel: '',
      ano_letivo: ''
    });
  };

  const handleAlunoSubmit = (e) => {
    e.preventDefault();
    // Aqui você faria a chamada para a API
    alert('Aluno cadastrado com sucesso!');
    setAlunoForm({
      username: '',
      email: '',
      password: '',
      genero: 'male',
      phone: '',
      classe: '',
      nivel: '',
      ano_letivo: ''
    });
  };

  const handlePaiSubmit = (e) => {
    e.preventDefault();
    // Aqui você faria a chamada para a API
    alert('Responsável cadastrado com sucesso!');
    setPaiForm({
      username: '',
      email: '',
      password: '',
      genero: 'male',
      phone: ''
    });
  };

  // Filtrar usuários com base no filtro ativo
  const filteredUsers = activeFilter === 'all' 
    ? users 
    : users.filter(user => user.type === activeFilter);

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="container mx-auto">
        {/* Cabeçalho */}
        <header className="bg-white shadow-md rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-blue-800">Sistema de Gestão Escolar</h1>
              <p className="text-gray-600">Cadastro de Professores, Alunos e Responsáveis</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="font-medium">Escola: <span className="text-blue-600">{userData.school}</span></p>
                <p className="text-sm text-gray-600">Província: {userData.province}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <i className="fas fa-user text-blue-600 text-xl"></i>
              </div>
            </div>
          </div>
        </header>

        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
          {/* Tabs de Navegação */}
          <div className="flex border-b">
            <button 
              className={`px-6 py-4 font-medium flex items-center ${activeTab === 'professor' ? 'active-tab' : 'text-gray-600'}`}
              onClick={() => setActiveTab('professor')}
            >
              <i className="fas fa-chalkboard-teacher mr-2"></i>Professor
            </button>
            <button 
              className={`px-6 py-4 font-medium flex items-center ${activeTab === 'aluno' ? 'active-tab' : 'text-gray-600'}`}
              onClick={() => setActiveTab('aluno')}
            >
              <i className="fas fa-user-graduate mr-2"></i>Aluno
            </button>
            <button 
              className={`px-6 py-4 font-medium flex items-center ${activeTab === 'pai' ? 'active-tab' : 'text-gray-600'}`}
              onClick={() => setActiveTab('pai')}
            >
              <i className="fas fa-users mr-2"></i>Responsável
            </button>
          </div>

          {/* Formulário de Professor */}
          {activeTab === 'professor' && (
            <div className="p-6">
              <h2 className="text-xl font-bold mb-6 text-gray-800">Cadastro de Professor</h2>
              <form onSubmit={handleProfessorSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nome de Usuário</label>
                    <input 
                      type="text" 
                      name="username"
                      placeholder="Nome de usuário" 
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                      value={professorForm.username}
                      onChange={handleProfessorChange}
                      required 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input 
                      type="email" 
                      name="email"
                      placeholder="Email" 
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                      value={professorForm.email}
                      onChange={handleProfessorChange}
                      required 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Senha</label>
                    <input 
                      type="password" 
                      name="password"
                      placeholder="Senha" 
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                      value={professorForm.password}
                      onChange={handleProfessorChange}
                      required 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Gênero</label>
                    <select 
                      name="genero"
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      value={professorForm.genero}
                      onChange={handleProfessorChange}
                    >
                      <option value="male">Masculino</option>
                      <option value="female">Feminino</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Telefone</label>
                    <input 
                      type="tel" 
                      name="phone"
                      placeholder="Telefone" 
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      value={professorForm.phone}
                      onChange={handleProfessorChange}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Formação</label>
                    <select 
                      name="formacao"
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      value={professorForm.formacao}
                      onChange={handleProfessorChange}
                    >
                      <option value="">Selecione a formação</option>
                      <option value="tecnico medio">Técnico Médio</option>
                      <option value="licenciado">Licenciado</option>
                      <option value="mestre">Mestre</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Classe</label>
                    <input 
                      type="text" 
                      name="classe"
                      placeholder="Classe" 
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      value={professorForm.classe}
                      onChange={handleProfessorChange}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nível</label>
                    <select 
                      name="nivel"
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      value={professorForm.nivel}
                      onChange={handleProfessorChange}
                    >
                      <option value="">Selecione o nível</option>
                      <option value="1">Nível 1</option>
                      <option value="2">Nível 2</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Ano Letivo</label>
                    <input 
                      type="text" 
                      name="ano_letivo"
                      placeholder="Ano Letivo" 
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      value={professorForm.ano_letivo}
                      onChange={handleProfessorChange}
                    />
                  </div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg mb-6">
                  <h3 className="font-medium text-gray-700 mb-2">Informações da Escola</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-600 mb-1">Escola</label>
                      <p className="font-medium">{userData.school}</p>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-600 mb-1">Província</label>
                      <p className="font-medium">{userData.province}</p>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-600 mb-1">Distrito</label>
                      <p className="font-medium">{userData.district}</p>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-600 mb-1">Bairro</label>
                      <p className="font-medium">{userData.neighborhood}</p>
                    </div>
                  </div>
                </div>
                <div className="flex justify-end">
                  <button 
                    type="submit" 
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
                  >
                    <i className="fas fa-save mr-2"></i> Cadastrar Professor
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Formulário de Aluno */}
          {activeTab === 'aluno' && (
            <div className="p-6">
              <h2 className="text-xl font-bold mb-6 text-gray-800">Cadastro de Aluno</h2>
              <form onSubmit={handleAlunoSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nome de Usuário</label>
                    <input 
                      type="text" 
                      name="username"
                      placeholder="Nome de usuário" 
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                      value={alunoForm.username}
                      onChange={handleAlunoChange}
                      required 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input 
                      type="email" 
                      name="email"
                      placeholder="Email" 
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                      value={alunoForm.email}
                      onChange={handleAlunoChange}
                      required 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Senha</label>
                    <input 
                      type="password" 
                      name="password"
                      placeholder="Senha" 
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                      value={alunoForm.password}
                      onChange={handleAlunoChange}
                      required 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Gênero</label>
                    <select 
                      name="genero"
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      value={alunoForm.genero}
                      onChange={handleAlunoChange}
                    >
                      <option value="male">Masculino</option>
                      <option value="female">Feminino</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Telefone</label>
                    <input 
                      type="tel" 
                      name="phone"
                      placeholder="Telefone" 
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      value={alunoForm.phone}
                      onChange={handleAlunoChange}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Classe</label>
                    <input 
                      type="text" 
                      name="classe"
                      placeholder="Classe" 
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      value={alunoForm.classe}
                      onChange={handleAlunoChange}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nível</label>
                    <select 
                      name="nivel"
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      value={alunoForm.nivel}
                      onChange={handleAlunoChange}
                    >
                      <option value="">Selecione o nível</option>
                      <option value="1">Nível 1</option>
                      <option value="2">Nível 2</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Ano Letivo</label>
                    <input 
                      type="text" 
                      name="ano_letivo"
                      placeholder="Ano Letivo" 
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      value={alunoForm.ano_letivo}
                      onChange={handleAlunoChange}
                    />
                  </div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg mb-6">
                  <h3 className="font-medium text-gray-700 mb-2">Informações da Escola</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-600 mb-1">Escola</label>
                      <p className="font-medium">{userData.school}</p>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-600 mb-1">Província</label>
                      <p className="font-medium">{userData.province}</p>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-600 mb-1">Distrito</label>
                      <p className="font-medium">{userData.district}</p>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-600 mb-1">Bairro</label>
                      <p className="font-medium">{userData.neighborhood}</p>
                    </div>
                  </div>
                </div>
                <div className="flex justify-end">
                  <button 
                    type="submit" 
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
                  >
                    <i className="fas fa-save mr-2"></i> Cadastrar Aluno
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Formulário de Responsável */}
          {activeTab === 'pai' && (
            <div className="p-6">
              <h2 className="text-xl font-bold mb-6 text-gray-800">Cadastro de Responsável</h2>
              <form onSubmit={handlePaiSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nome de Usuário</label>
                    <input 
                      type="text" 
                      name="username"
                      placeholder="Nome de usuário" 
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                      value={paiForm.username}
                      onChange={handlePaiChange}
                      required 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input 
                      type="email" 
                      name="email"
                      placeholder="Email" 
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                      value={paiForm.email}
                      onChange={handlePaiChange}
                      required 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Senha</label>
                    <input 
                      type="password" 
                      name="password"
                      placeholder="Senha" 
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500" 
                      value={paiForm.password}
                      onChange={handlePaiChange}
                      required 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Gênero</label>
                    <select 
                      name="genero"
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      value={paiForm.genero}
                      onChange={handlePaiChange}
                    >
                      <option value="male">Masculino</option>
                      <option value="female">Feminino</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Telefone</label>
                    <input 
                      type="tel" 
                      name="phone"
                      placeholder="Telefone" 
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      value={paiForm.phone}
                      onChange={handlePaiChange}
                    />
                  </div>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg mb-6">
                  <h3 className="font-medium text-gray-700 mb-2">Informações da Escola</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-600 mb-1">Escola</label>
                      <p className="font-medium">{userData.school}</p>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-600 mb-1">Província</label>
                      <p className="font-medium">{userData.province}</p>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-600 mb-1">Distrito</label>
                      <p className="font-medium">{userData.district}</p>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-600 mb-1">Bairro</label>
                      <p className="font-medium">{userData.neighborhood}</p>
                    </div>
                  </div>
                </div>
                <div className="flex justify-end">
                  <button 
                    type="submit" 
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
                  >
                    <i className="fas fa-save mr-2"></i> Cadastrar Responsável
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Lista de Usuários Cadastrados */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold mb-6 text-gray-800">Usuários Cadastrados</h2>
          
          <div className="flex space-x-2 mb-4">
            <button 
              className={`px-4 py-2 rounded-lg ${activeFilter === 'all' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
              onClick={() => setActiveFilter('all')}
            >
              Todos
            </button>
            <button 
              className={`px-4 py-2 rounded-lg ${activeFilter === 'professor' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
              onClick={() => setActiveFilter('professor')}
            >
              Professores
            </button>
            <button 
              className={`px-4 py-2 rounded-lg ${activeFilter === 'aluno' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
              onClick={() => setActiveFilter('aluno')}
            >
              Alunos
            </button>
            <button 
              className={`px-4 py-2 rounded-lg ${activeFilter === 'pai' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}
              onClick={() => setActiveFilter('pai')}
            >
              Responsáveis
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nome</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tipo</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Formação</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Classe/Nível</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredUsers.map(user => (
                  <tr key={user.id}>
                    <td className="px-6 py-4 whitespace-nowrap">{user.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        user.type === 'professor' ? 'bg-blue-100 text-blue-800' :
                        user.type === 'aluno' ? 'bg-green-100 text-green-800' :
                        'bg-purple-100 text-purple-800'
                      }`}>
                        {user.type === 'professor' ? 'Professor' : 
                         user.type === 'aluno' ? 'Aluno' : 'Responsável'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">{user.email}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{user.formacao || '-'}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {user.classe && user.nivel ? `${user.classe} - ${user.nivel}` : '-'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button className="text-blue-600 hover:text-blue-900 mr-2">
                        <i className="fas fa-edit"></i>
                      </button>
                      <button className="text-red-600 hover:text-red-900">
                        <i className="fas fa-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <style jsx>{`
        .active-tab {
          background-color: #3b82f6;
          color: white;
        }
      `}</style>
    </div>
  );
};

export default GestaoEscolar;