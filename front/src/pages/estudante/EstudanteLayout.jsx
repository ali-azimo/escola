import React, { useState, useEffect } from "react";
import {
  FaCalendarAlt,
  FaClock,
  FaChartLine,
  FaExclamationTriangle,
  FaBook,
  FaBell,
  FaSearch,
  FaChevronDown,
  FaSignOutAlt,
  FaUserGraduate,
  FaClipboardList,
  FaBirthdayCake,
  FaChalkboardTeacher
} from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { signOutUserSuccess, signInSuccess } from "../../redux/user/userSlice";

// Componente principal
const StudentDashboard = () => {
  const [activeTab, setActiveTab] = useState("inicio");
  const [schedule, setSchedule] = useState([]);
  const [exams, setExams] = useState([]);
  const [grades, setGrades] = useState([]);
  const [absences, setAbsences] = useState({});
  const [birthdays, setBirthdays] = useState([]);
  const [loading, setLoading] = useState(true);
  const [profileOpen, setProfileOpen] = useState(false);
  const dispatch = useDispatch();
  
  // Obter dados do usuário do estado Redux
  const { currentUser } = useSelector((state) => state.user);
  const userRole = currentUser?.role || "estudante";
  const turmaNome = currentUser?.turma || "10ºA";
  const firstLetter = currentUser?.name ? currentUser.name.charAt(0).toUpperCase() : "E";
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
            turma: data.turma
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
      // Horário das aulas
      const mockSchedule = [
        { day: "Segunda", time: "08:00 - 09:30", subject: "Matemática", teacher: "Prof. Silva", room: "Sala 12" },
        { day: "Segunda", time: "10:00 - 11:30", subject: "Português", teacher: "Prof. Santos", room: "Sala 15" },
        { day: "Terça", time: "08:00 - 09:30", subject: "Física", teacher: "Prof. Oliveira", room: "Sala 10" },
        { day: "Terça", time: "14:00 - 15:30", subject: "Química", teacher: "Prof. Costa", room: "Sala 8" },
        { day: "Quarta", time: "09:30 - 11:00", subject: "História", teacher: "Prof. Mendes", room: "Sala 14" },
        { day: "Quinta", time: "10:00 - 11:30", subject: "Inglês", teacher: "Prof. Lima", room: "Sala 9" },
        { day: "Sexta", time: "08:00 - 09:30", subject: "Educação Física", teacher: "Prof. Rocha", room: "Ginásio" }
      ];

      // Exames e provas
      const mockExams = [
        { 
          id: 1, 
          subject: "Matemática", 
          date: "2023-11-15", 
          time: "10:30 - 12:00", 
          room: "Sala 12", 
          teacher: "Prof. Silva",
          topics: "Álgebra, Geometria",
          importance: "alta"
        },
        { 
          id: 2, 
          subject: "Português", 
          date: "2023-11-18", 
          time: "09:00 - 10:30", 
          room: "Sala 15", 
          teacher: "Prof. Santos",
          topics: "Gramática, Literatura",
          importance: "média"
        },
        { 
          id: 3, 
          subject: "Física", 
          date: "2023-11-22", 
          time: "14:00 - 15:30", 
          room: "Sala 10", 
          teacher: "Prof. Oliveira",
          topics: "Mecânica, Termodinâmica",
          importance: "alta"
        },
        { 
          id: 4, 
          subject: "Química", 
          date: "2023-11-25", 
          time: "11:00 - 12:30", 
          room: "Laboratório 2", 
          teacher: "Prof. Costa",
          topics: "Reações químicas, Estequiometria",
          importance: "média"
        }
      ];

      // Notas
      const mockGrades = [
        { subject: "Matemática", grade1: 14, grade2: 15, grade3: 13, average: 14.0, status: "Aprovado" },
        { subject: "Português", grade1: 12, grade2: 13, grade3: 14, average: 13.0, status: "Aprovado" },
        { subject: "Física", grade1: 10, grade2: 11, grade3: 12, average: 11.0, status: "Aprovado" },
        { subject: "Química", grade1: 9, grade2: 8, grade3: 10, average: 9.0, status: "Recuperação" },
        { subject: "História", grade1: 15, grade2: 14, grade3: 16, average: 15.0, status: "Aprovado" },
        { subject: "Inglês", grade1: 13, grade2: 14, grade3: 12, average: 13.0, status: "Aprovado" },
        { subject: "Educação Física", grade1: 17, grade2: 16, grade3: 18, average: 17.0, status: "Aprovado" }
      ];

      // Faltas
      const mockAbsences = {
        total: 8,
        justified: 5,
        unjustified: 3,
        bySubject: [
          { subject: "Matemática", total: 2, justified: 1, unjustified: 1 },
          { subject: "Português", total: 1, justified: 1, unjustified: 0 },
          { subject: "Física", total: 3, justified: 2, unjustified: 1 },
          { subject: "Química", total: 2, justified: 1, unjustified: 1 }
        ]
      };

      // Aniversários
      const mockBirthdays = [
        { name: "Ana Silva", date: "2023-11-12", className: "10ºA" },
        { name: "Carlos Oliveira", date: "2023-11-15", className: "10ºB" },
        { name: "Mariana Costa", date: "2023-11-18", className: "10ºA" },
        { name: "Pedro Santos", date: "2023-11-20", className: "11ºB" }
      ];

      setSchedule(mockSchedule);
      setExams(mockExams);
      setGrades(mockGrades);
      setAbsences(mockAbsences);
      setBirthdays(mockBirthdays);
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

  // Componente de card de estatística
  const StatCard = ({ icon, title, value, color, subtitle }) => (
    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center transition-all hover:shadow-md">
      <div className={`p-3 rounded-full mb-3 ${color}`}>{icon}</div>
      <h3 className="font-semibold text-gray-600 text-sm mb-1">{title}</h3>
      <p className="text-2xl font-bold text-gray-800">{value}</p>
      {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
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

  // Componente de exame
  const ExamCard = ({ exam }) => (
    <div className={`p-4 rounded-lg mb-3 ${exam.importance === 'alta' ? 'bg-red-50 border-l-4 border-red-500' : 'bg-yellow-50 border-l-4 border-yellow-500'}`}>
      <div className="flex justify-between items-start">
        <div>
          <h4 className="font-semibold text-gray-800">{exam.subject}</h4>
          <p className="text-sm text-gray-600">{exam.teacher}</p>
        </div>
        <span className={`px-2 py-1 rounded-full text-xs ${exam.importance === 'alta' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}>
          {exam.importance === 'alta' ? 'Prioridade Alta' : 'Prioridade Média'}
        </span>
      </div>
      <div className="mt-2 text-sm">
        <p className="text-gray-700"><FaCalendarAlt className="inline mr-2" />{exam.date}</p>
        <p className="text-gray-700"><FaClock className="inline mr-2" />{exam.time}</p>
        <p className="text-gray-700"><FaChalkboardTeacher className="inline mr-2" />{exam.room}</p>
      </div>
      <p className="text-sm text-gray-600 mt-2"><span className="font-medium">Matéria:</span> {exam.topics}</p>
    </div>
  );

  // Componente de aniversário
  const BirthdayCard = ({ birthday }) => (
    <div className="p-3 bg-pink-50 rounded-lg mb-2 flex items-center">
      <FaBirthdayCake className="text-pink-500 mr-3" />
      <div>
        <p className="font-medium text-gray-800">{birthday.name}</p>
        <p className="text-sm text-gray-600">{birthday.date} • {birthday.className}</p>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-md">
        <div className="p-5 border-b">
          <h1 className="text-xl font-bold text-blue-700">Sistema Acadêmico</h1>
          <p className="text-xs text-gray-500">Painel do Estudante</p>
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
              <p className="font-medium">{currentUser?.name || "Estudante"}</p>
              <p className="text-sm text-gray-600">{turmaNome}</p>
            </div>
          </div>
          
          <NavItem 
            icon={<FaChartLine />} 
            label="Início" 
            tab="inicio" 
            active={activeTab === "inicio"} 
          />
          
          <NavItem 
            icon={<FaClock />} 
            label="Meu Horário" 
            tab="horario" 
            active={activeTab === "horario"} 
          />
          
          <NavItem 
            icon={<FaClipboardList />} 
            label="Provas e Exames" 
            tab="exames" 
            active={activeTab === "exames"} 
          />
          
          <NavItem 
            icon={<FaBook />} 
            label="Notas e Resultados" 
            tab="notas" 
            active={activeTab === "notas"} 
          />
          
          <NavItem 
            icon={<FaExclamationTriangle />} 
            label="Minhas Faltas" 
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
                placeholder="Pesquisar disciplinas, professores..."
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
                      {currentUser?.name || "Estudante"}
                    </p>
                    <p className="text-xs text-gray-500 capitalize">
                      {userRole} - {turmaNome}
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
              {activeTab === "inicio" && "Visão Geral"}
              {activeTab === "horario" && "Meu Horário"}
              {activeTab === "exames" && "Provas e Exames"}
              {activeTab === "notas" && "Notas e Resultados"}
              {activeTab === "faltas" && "Minhas Faltas"}
            </h2>
            <p className="text-sm text-gray-600">{new Date().toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Coluna principal */}
            <div className="lg:col-span-2">
              {activeTab === "inicio" && (
                <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
                    <StatCard
                      icon={<FaClipboardList className="text-white text-xl" />}
                      title="Próximas Provas"
                      value={exams.length}
                      color="bg-red-500"
                      subtitle="Nos próximos 15 dias"
                    />
                    
                    <StatCard
                      icon={<FaBook className="text-white text-xl" />}
                      title="Média Geral"
                      value={(grades.reduce((sum, grade) => sum + grade.average, 0) / grades.length).toFixed(1)}
                      color="bg-green-500"
                      subtitle={`${grades.filter(g => g.status === "Aprovado").length}/${grades.length} disciplinas`}
                    />
                    
                    <StatCard
                      icon={<FaExclamationTriangle className="text-white text-xl" />}
                      title="Faltas Totais"
                      value={absences.total}
                      color="bg-yellow-500"
                      subtitle={`${absences.justified} justificadas, ${absences.unjustified} não justificadas`}
                    />
                    
                    <StatCard
                      icon={<FaUserGraduate className="text-white text-xl" />}
                      title="Situação Acadêmica"
                      value={grades.filter(g => g.status !== "Aprovado").length === 0 ? "Regular" : "Atenção"}
                      color={grades.filter(g => g.status !== "Aprovado").length === 0 ? "bg-blue-500" : "bg-orange-500"}
                      subtitle={grades.filter(g => g.status !== "Aprovado").length > 0 ? `${grades.filter(g => g.status !== "Aprovado").length} disciplina(s) em recuperação` : "Todas as disciplinas em dia"}
                    />
                  </div>

                  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
                    <h3 className="font-semibold text-gray-800 mb-4">Próximas Provas e Exames</h3>
                    <div className="space-y-4">
                      {exams.slice(0, 3).map(exam => (
                        <ExamCard key={exam.id} exam={exam} />
                      ))}
                    </div>
                    <button 
                      onClick={() => setActiveTab("exames")}
                      className="w-full mt-4 text-blue-600 hover:text-blue-800 text-sm font-medium"
                    >
                      Ver todas as provas →
                    </button>
                  </div>
                </>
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
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Disciplina</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Professor</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Sala</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {schedule.map((item, index) => (
                          <tr key={index}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.day}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.time}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.subject}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.teacher}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.room}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === "exames" && (
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
                  <h3 className="font-semibold text-gray-800 mb-4">Calendário de Provas e Exames</h3>
                  <div className="mb-4 flex flex-wrap gap-2">
                    <button className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">Todas</button>
                    <button className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">Matemática</button>
                    <button className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">Português</button>
                    <button className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">Física</button>
                    <button className="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">Química</button>
                  </div>
                  <div className="space-y-4">
                    {exams.map(exam => (
                      <ExamCard key={exam.id} exam={exam} />
                    ))}
                  </div>
                </div>
              )}

              {activeTab === "notas" && (
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
                  <h3 className="font-semibold text-gray-800 mb-4">Notas e Resultados</h3>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Disciplina</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">1ª Avaliação</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">2ª Avaliação</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">3ª Avaliação</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Média</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Situação</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {grades.map((grade, index) => (
                          <tr key={index}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{grade.subject}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{grade.grade1}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{grade.grade2}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{grade.grade3}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                              <span className={`px-2 py-1 rounded-full ${grade.average >= 10 ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                                {grade.average.toFixed(1)}
                              </span>
                            </td>
                            <td className="px-6 py-4 whitespace-nowrap">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${grade.status === "Aprovado" ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}>
                                {grade.status}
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
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="text-sm font-medium text-gray-600">Total de Faltas</h4>
                      <p className="text-2xl font-bold text-gray-800">{absences.total}</p>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <h4 className="text-sm font-medium text-gray-600">Faltas Justificadas</h4>
                      <p className="text-2xl font-bold text-gray-800">{absences.justified}</p>
                    </div>
                    <div className="bg-red-50 p-4 rounded-lg">
                      <h4 className="text-sm font-medium text-gray-600">Faltas Não Justificadas</h4>
                      <p className="text-2xl font-bold text-gray-800">{absences.unjustified}</p>
                    </div>
                  </div>
                  
                  <h4 className="font-medium text-gray-700 mb-3">Faltas por Disciplina</h4>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Disciplina</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Justificadas</th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Não Justificadas</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {absences.bySubject && absences.bySubject.map((item, index) => (
                          <tr key={index}>
                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.subject}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.total}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.justified}</td>
                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.unjustified}</td>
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
                  {exams.slice(0, 2).map(exam => (
                    <ExamCard key={exam.id} exam={exam} />
                  ))}
                </div>
                <button 
                  onClick={() => setActiveTab("exames")}
                  className="w-full mt-4 text-blue-600 hover:text-blue-800 text-sm font-medium"
                >
                  Ver todos os eventos →
                </button>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
                <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <FaBirthdayCake /> Próximos Aniversários
                </h3>
                <div className="space-y-3">
                  {birthdays.map((bday, index) => (
                    <BirthdayCard key={index} birthday={bday} />
                  ))}
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <FaChalkboardTeacher /> Meus Professores
                </h3>
                <div className="space-y-3">
                  {schedule.reduce((unique, item) => {
                    if (!unique.find(t => t.teacher === item.teacher)) {
                      unique.push({ teacher: item.teacher, subject: item.subject });
                    }
                    return unique;
                  }, []).map((item, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                      <div>
                        <p className="font-medium">{item.teacher}</p>
                        <p className="text-sm text-gray-600">{item.subject}</p>
                      </div>
                      <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">Contato</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default StudentDashboard;