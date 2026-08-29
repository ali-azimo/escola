import React, { useState, useEffect } from "react";
import {
  FaChalkboardTeacher,
  FaUsers,
  FaClipboardList,
  FaCalendarAlt,
  FaClock,
  FaChartLine,
  FaExclamationTriangle,
  FaSchool,
  FaMapMarkerAlt,
  FaBook,
  FaBell,
  FaSearch,
  FaChevronDown,
  FaSignOutAlt
} from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { signOutUserSuccess, signInSuccess } from "../../redux/user/userSlice";

// Componente principal
const ProfessorDashboard = () => {
  const [activeTab, setActiveTab] = useState("resumo");
  const [students, setStudents] = useState([]);
  const [schedule, setSchedule] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [profileOpen, setProfileOpen] = useState(false);
  const dispatch = useDispatch();
  
  // Obter dados do usuário do estado Redux
  const { currentUser } = useSelector((state) => state.user);
  const userRole = currentUser?.role || "professor";
  const distritoNome = currentUser?.distrito || "Distrito";
  const firstLetter = currentUser?.name ? currentUser.name.charAt(0).toUpperCase() : "P";
  const avatar = currentUser?.avatar || null;

  // Carregar utilizador atual
  useEffect(() => {
    fetch("/api/user/me", { credentials: "include" })
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error("Não autenticado");
      })
      .then((data) => {
        dispatch(
          signInSuccess({
            _id: data._id,
            name: data.username,
            role: data.role,
            avatar: data.avatar,
            distrito: data.distrito
          })
        );
      })
      .catch((err) => {
        console.error("Erro ao carregar usuário atual:", err);
        dispatch(signOutUserSuccess());
      });
  }, [dispatch]);

  // Dados simulados
  useEffect(() => {
    // Simular carregamento de dados
    setTimeout(() => {
      // Dados dos estudantes
      const mockStudents = [
        { id: 1, name: "Ana Santos", gender: "F", absences: 5, justified: 2, grades: [12, 14, 13], average: 13 },
        { id: 2, name: "Bruno Oliveira", gender: "M", absences: 8, justified: 1, grades: [10, 11, 9], average: 10 },
        { id: 3, name: "Carla Mendes", gender: "F", absences: 3, justified: 0, grades: [15, 16, 17], average: 16 },
        { id: 4, name: "Diego Almeida", gender: "M", absences: 12, justified: 4, grades: [8, 9, 10], average: 9 },
        { id: 5, name: "Eduarda Lima", gender: "F", absences: 20, justified: 5, grades: [14, 13, 15], average: 14 },
        { id: 6, name: "Felipe Costa", gender: "M", absences: 18, justified: 10, grades: [7, 8, 6], average: 7 },
        { id: 7, name: "Gabriela Rocha", gender: "F", absences: 2, justified: 0, grades: [17, 16, 18], average: 17 },
        { id: 8, name: "Henrique Souza", gender: "M", absences: 7, justified: 3, grades: [11, 12, 10], average: 11 }
      ];

      // Horário das aulas
      const mockSchedule = [
        { day: "Segunda", time: "08:00 - 09:30", class: "Matemática - 10ºA", room: "Sala 12" },
        { day: "Segunda", time: "10:00 - 11:30", class: "Matemática - 11ºB", room: "Sala 15" },
        { day: "Terça", time: "08:00 - 09:30", class: "Matemática - 10ºB", room: "Sala 10" },
        { day: "Terça", time: "14:00 - 15:30", class: "Matemática - 12ºA", room: "Sala 8" },
        { day: "Quarta", time: "09:30 - 11:00", class: "Matemática - 11ºA", room: "Sala 14" },
        { day: "Quinta", time: "10:00 - 11:30", class: "Matemática - 12ºB", room: "Sala 9" },
        { day: "Sexta", time: "08:00 - 09:30", class: "Matemática - 10ºA", room: "Sala 12" }
      ];

      // Eventos (visitas e exames)
      const mockEvents = [
        { 
          id: 1, 
          type: "visita", 
          title: "Visita ao Museu Nacional", 
          date: "2023-11-15", 
          time: "09:00 - 12:00", 
          location: "Museu Nacional de História", 
          class: "10ºA",
          description: "Visita de estudo para complementar a matéria de História"
        },
        { 
          id: 2, 
          type: "exame", 
          title: "Exame de Matemática", 
          date: "2023-11-20", 
          time: "10:30 - 12:00", 
          location: "Sala 12", 
          class: "10ºA",
          description: "Avaliação do 2º período"
        },
        { 
          id: 3, 
          type: "visita", 
          title: "Visita ao Planetário", 
          date: "2023-11-25", 
          time: "14:00 - 16:30", 
          location: "Planetário Municipal", 
          class: "11ºB",
          description: "Atividade relacionada com Astronomia e Física"
        },
        { 
          id: 4, 
          type: "exame", 
          title: "Exame de Português", 
          date: "2023-11-28", 
          time: "09:00 - 10:30", 
          location: "Sala 8", 
          class: "12ºA",
          description: "Avaliação de literatura portuguesa"
        },
        { 
          id: 5, 
          type: "visita", 
          title: "Visita à Biblioteca Municipal", 
          date: "2023-12-05", 
          time: "10:00 - 11:30", 
          location: "Biblioteca Central", 
          class: "10ºB",
          description: "Pesquisa para trabalho de grupo"
        }
      ];

      setStudents(mockStudents);
      setSchedule(mockSchedule);
      setEvents(mockEvents);
      setLoading(false);
    }, 1000);
  }, []);

  const handleLogout = async () => {
    // Lógica de logout aqui
    await fetch("/api/user/signout", {
      method: "POST",
      credentials: "include",
    }).catch(() => {});
    dispatch(signOutUserSuccess());
  };

  // Função para calcular a situação do aluno
  const getStudentStatus = (student) => {
    if (student.absences - student.justified >= 20) {
      return { status: "Reprovado por faltas", type: "danger" };
    } else if (student.average < 10) {
      return { status: "Reprovado por nota", type: "danger" };
    } else {
      return { status: "Aprovado", type: "success" };
    }
  };

  // Componente de card de estatística
  const StatCard = ({ icon, title, value, color }) => (
    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center transition-all hover:shadow-md">
      <div className={`p-3 rounded-full mb-3 ${color}`}>{icon}</div>
      <h3 className="font-semibold text-gray-600 text-sm mb-1">{title}</h3>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
    </div>
  );

  // Componente de item de navegação
  const NavItem = ({ icon, label, tab, active }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`flex items-center gap-3 p-3 rounded-lg transition-colors w-full text-left ${
        active
          ? "bg-blue-50 text-blue-600 border-r-4 border-blue-600"
          : "text-gray-600 hover:bg-gray-50"
      }`}
    >
      {icon}
      <span className="font-medium">{label}</span>
    </button>
  );

  // Componente de evento
  const EventCard = ({ event }) => (
    <div className={`p-4 rounded-lg mb-3 ${event.type === 'exame' ? 'bg-red-50 border-l-4 border-red-500' : 'bg-blue-50 border-l-4 border-blue-500'}`}>
      <div className="flex justify-between items-start">
        <div>
          <h4 className="font-semibold text-gray-800">{event.title}</h4>
          <p className="text-sm text-gray-600">{event.class}</p>
        </div>
        <span className={`px-2 py-1 rounded-full text-xs ${event.type === 'exame' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'}`}>
          {event.type === 'exame' ? 'Exame' : 'Visita'}
        </span>
      </div>
      <div className="mt-2 text-sm">
        <p className="text-gray-700"><FaCalendarAlt className="inline mr-2" />{event.date}</p>
        <p className="text-gray-700"><FaClock className="inline mr-2" />{event.time}</p>
        <p className="text-gray-700"><FaMapMarkerAlt className="inline mr-2" />{event.location}</p>
      </div>
      <p className="text-sm text-gray-600 mt-2">{event.description}</p>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-md">
        <div className="p-5 border-b">
          <h1 className="text-xl font-bold text-blue-700">Sistema Acadêmico</h1>
          <p className="text-xs text-gray-500">Painel do Professor</p>
        </div>
        <nav className="p-4">
          <div className="mb-6 flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
            {avatar ? (
              <img
                src={avatar}
                alt="avatar"
                className="w-12 h-12 rounded-full object-cover"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
                {firstLetter}
              </div>
            )}
            <div>
              <p className="font-medium">{currentUser?.name || "Professor"}</p>
              <p className="text-sm text-gray-600">Matemática</p>
            </div>
          </div>
          
          <NavItem 
            icon={<FaChartLine />} 
            label="Resumo da Disciplina" 
            tab="resumo" 
            active={activeTab === "resumo"} 
          />
          
          <NavItem 
            icon={<FaClock />} 
            label="Horário de Aulas" 
            tab="horario" 
            active={activeTab === "horario"} 
          />
          
          <NavItem 
            icon={<FaUsers />} 
            label="Estudantes" 
            tab="estudantes" 
            active={activeTab === "estudantes"} 
          />
          
          <NavItem 
            icon={<FaClipboardList />} 
            label="Lançar Notas" 
            tab="notas" 
            active={activeTab === "notas"} 
          />
          
          <NavItem 
            icon={<FaExclamationTriangle />} 
            label="Registro de Faltas" 
            tab="faltas" 
            active={activeTab === "faltas"} 
          />
        </nav>
      </div>

      {/* Conteúdo Principal */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 p-4">
          <div className="flex items-center justify-between">
            <div className="relative w-64">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Pesquisar escolas, professores..."
                className="pl-10 pr-4 py-2 w-full rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>

            <div className="flex items-center gap-4">
              <button className="relative p-2 text-gray-500 hover:text-gray-700">
                <FaBell className="text-lg" />
                <span className="absolute top-0 right-0 bg-red-500 text-white rounded-full text-xs h-4 w-4 flex items-center justify-center">
                  3
                </span>
              </button>

              <div className="relative">
                <button
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-3"
                >
                  {avatar ? (
                    <img
                      src={avatar}
                      alt="avatar"
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
                      {firstLetter}
                    </div>
                  )}
                  <div className="flex flex-col text-left">
                    <p className="font-medium text-gray-800 text-sm">
                      {currentUser?.name || "Usuário"}
                    </p>
                    <p className="text-xs text-gray-500 capitalize">
                      {userRole} - {distritoNome}
                    </p>
                  </div>
                  <FaChevronDown className="text-gray-400 text-xs" />
                </button>

                {profileOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-10">
                    <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      Meu Perfil
                    </button>
                    <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                      Configurações
                    </button>
                    <hr className="my-1" />
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-2 w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50"
                    >
                      <FaSignOutAlt /> Sair
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6 bg-gray-50">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">
              {activeTab === "resumo" && "Resumo da Disciplina"}
              {activeTab === "horario" && "Horário de Aulas"}
              {activeTab === "estudantes" && "Lista de Estudantes"}
              {activeTab === "notas" && "Gestão de Notas"}
              {activeTab === "faltas" && "Registro de Faltas"}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Coluna principal */}
            <div className="lg:col-span-2">
              {activeTab === "resumo" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
                  <StatCard
                    icon={<FaUsers className="text-white text-xl" />}
                    title="Total de Estudantes"
                    value={students.length}
                    color="bg-blue-500"
                  />
                  
                  <StatCard
                    icon={<FaClipboardList className="text-white text-xl" />}
                    title="Aprovados"
                    value={students.filter(s => getStudentStatus(s).type === "success").length}
                    color="bg-green-500"
                  />
                  
                  <StatCard
                    icon={<FaExclamationTriangle className="text-white text-xl" />}
                    title="Reprovados por Faltas"
                    value={students.filter(s => s.absences - s.justified >= 20).length}
                    color="bg-red-500"
                  />
                  
                  <StatCard
                    icon={<FaChartLine className="text-white text-xl" />}
                    title="Reprovados por Nota"
                    value={students.filter(s => s.average < 10 && s.absences - s.justified < 20).length}
                    color="bg-yellow-500"
                  />
                </div>
              )}

              {activeTab === "horario" && (
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
                  <h3 className="font-semibold text-gray-800 mb-4">Meu Horário Semanal</h3>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Dia</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Horário</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Turma</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sala</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {schedule.map((item, index) => (
                          <tr key={index}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.day}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.time}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.class}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.room}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === "estudantes" && (
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="font-semibold text-gray-800">Lista de Estudantes</h3>
                    <div className="relative">
                      <input 
                        type="text" 
                        placeholder="Pesquisar estudante..." 
                        className="pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                      />
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <span className="text-gray-400">🔍</span>
                      </div>
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nome</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Faltas</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Justificadas</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nota 1</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nota 2</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nota 3</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Média</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Situação</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {students.map((student) => {
                          const status = getStudentStatus(student);
                          return (
                            <tr key={student.id}>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center">
                                  <div className="flex-shrink-0 h-10 w-10">
                                    <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                                      {student.gender === "F" ? "👩" : "👨"}
                                    </div>
                                  </div>
                                  <div className="ml-4">
                                    <div className="text-sm font-medium text-gray-900">{student.name}</div>
                                  </div>
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.absences}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.justified}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.grades[0]}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.grades[1]}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{student.grades[2]}</td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                <span className={`px-2 py-1 rounded-full ${student.average >= 10 ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                                  {student.average.toFixed(1)}
                                </span>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${status.type === "success" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                                  {status.status}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === "notas" && (
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
                  <h3 className="font-semibold text-gray-800 mb-4">Lançamento de Notas</h3>
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Selecionar Turma</label>
                    <select className="w-full md:w-64 px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
                      <option>10 Classe - Turma A</option>
                      <option>10 Classe - Turma B</option>
                      <option>11 Classe - Turma A</option>
                      <option>11 Classe - Turma B</option>
                      <option>12 Classe - Turma A</option>
                      <option>12 Classe - Turma B</option>
                    </select>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nome</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">1ª Avaliação</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">2ª Avaliação</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">3ª Avaliação</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Média</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {students.map((student) => (
                          <tr key={student.id}>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-medium text-gray-900">{student.name}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <input 
                                type="number" 
                                min="0" 
                                max="20" 
                                className="w-16 px-2 py-1 border border-gray-300 rounded"
                                value={student.grades[0]}
                                readOnly
                              />
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <input 
                                type="number" 
                                min="0" 
                                max="20" 
                                className="w-16 px-2 py-1 border border-gray-300 rounded"
                                value={student.grades[1]}
                                readOnly
                              />
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <input 
                                type="number" 
                                min="0" 
                                max="20" 
                                className="w-16 px-2 py-1 border border-gray-300 rounded"
                                value={student.grades[2]}
                                readOnly
                              />
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                              <span className={`px-2 py-1 rounded-full ${student.average >= 10 ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                                {student.average.toFixed(1)}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === "faltas" && (
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
                  <h3 className="font-semibold text-gray-800 mb-4">Registro de Faltas</h3>
                  <div className="mb-6 flex flex-col md:flex-row md:items-center gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Selecionar Turma</label>
                      <select className="w-full md:w-64 px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
                        <option>10º Ano - Turma A</option>
                        <option>10º Ano - Turma B</option>
                        <option>11º Ano - Turma A</option>
                        <option>11º Ano - Turma B</option>
                        <option>12º Ano - Turma A</option>
                        <option>12º Ano - Turma B</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Data</label>
                      <input 
                        type="date" 
                        className="w-full md:w-48 px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                      />
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nome</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Presença</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Justificativa</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {students.map((student) => (
                          <tr key={student.id}>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <div className="text-sm font-medium text-gray-900">{student.name}</div>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <select className="px-3 py-1 border border-gray-300 rounded">
                                <option value="presente">Presente</option>
                                <option value="falta">Falta</option>
                                <option value="justificada">Justificada</option>
                              </select>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <input 
                                type="text" 
                                placeholder="Motivo da falta..." 
                                className="w-full md:w-64 px-3 py-1 border border-gray-300 rounded"
                              />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            {/* Coluna lateral com eventos */}
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
                <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <FaCalendarAlt /> Próximos Eventos
                </h3>
                <div className="space-y-4">
                  {events.map(event => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
                <button className="w-full mt-4 text-blue-600 hover:text-blue-800 text-sm font-medium">
                  Ver todos os eventos →
                </button>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <FaSchool /> Turmas Ministradas
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                    <span className="font-medium">10º Ano - Turma A</span>
                    <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">32 alunos</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                    <span className="font-medium">10º Ano - Turma B</span>
                    <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">28 alunos</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                    <span className="font-medium">11º Ano - Turma A</span>
                    <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">30 alunos</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                    <span className="font-medium">12º Ano - Turma B</span>
                    <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">27 alunos</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ProfessorDashboard;