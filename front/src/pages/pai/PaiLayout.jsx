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
  FaChalkboardTeacher,
  FaMoneyBillWave,
  FaEnvelope,
  FaUserFriends,
  FaSpinner,
  FaGraduationCap,
  FaUniversity,
  FaFileAlt,
  FaCheckCircle,
  FaTimesCircle
} from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { signOutUserSuccess, signInSuccess } from "../../redux/user/userSlice";

// Componente de loading
const LoadingSpinner = () => (
  <div className="flex min-h-screen bg-gray-50 items-center justify-center">
    <div className="text-center">
      <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
      <p className="text-gray-600">A carregar dados...</p>
    </div>
  </div>
);

// Componente de erro
const ErrorMessage = ({ message, onRetry }) => (
  <div className="flex min-h-screen bg-gray-50 items-center justify-center">
    <div className="text-center p-6 bg-white rounded-lg shadow-md max-w-md">
      <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <FaExclamationTriangle className="text-red-500 text-xl" />
      </div>
      <h3 className="text-lg font-medium text-gray-900 mb-2">Ocorreu um erro</h3>
      <p className="text-gray-600 mb-4">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          Tentar Novamente
        </button>
      )}
    </div>
  </div>
);

// Componente EventCard
const EventCard = ({ event }) => (
  <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
    <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white mt-1">
      <FaCalendarAlt />
    </div>
    <div className="flex-1">
      <p className="font-medium text-gray-800">{event.title}</p>
      <p className="text-sm text-gray-600 flex items-center gap-1">
        <FaClock className="text-xs" />
        {event.date} • {event.time}
      </p>
      <p className="text-xs text-gray-500 mt-1">{event.description}</p>
    </div>
  </div>
);

// Componente MeetingCard
const MeetingCard = ({ meeting }) => (
  <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
    <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white mt-1">
      <FaUserFriends />
    </div>
    <div className="flex-1">
      <p className="font-medium text-gray-800">{meeting.title}</p>
      <p className="text-sm text-gray-600 flex items-center gap-1">
        <FaClock className="text-xs" />
        {meeting.date} • {meeting.time}
      </p>
      <p className="text-xs text-gray-500 mt-1">Com: {meeting.teacher}</p>
    </div>
    <button className="px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-700">
      Confirmar
    </button>
  </div>
);

// Componente PaymentCard
const PaymentCard = ({ payment, isCurrent = false }) => (
  <div className={`p-4 rounded-lg ${isCurrent ? 'bg-blue-50 border border-blue-200' : 'bg-gray-50'}`}>
    <div className="flex justify-between items-center mb-2">
      <span className="font-medium text-gray-800">{payment.month}</span>
      <span className={`px-2 py-1 rounded text-xs ${
        payment.status === 'Pago' ? 'bg-green-100 text-green-800' : 
        payment.status === 'Pendente' ? 'bg-yellow-100 text-yellow-800' : 
        'bg-red-100 text-red-800'
      }`}>
        {payment.status}
      </span>
    </div>
    <div className="flex justify-between items-center">
      <span className="text-gray-600">Valor:</span>
      <span className="font-bold text-gray-800">{payment.amount}mzn</span>
    </div>
    {payment.dueDate && (
      <div className="flex justify-between items-center mt-1">
        <span className="text-gray-600">Vencimento:</span>
        <span className="text-sm text-gray-700">{payment.dueDate}</span>
      </div>
    )}
  </div>
);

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
const NavItem = ({ icon, label, tab, active, onClick }) => (
  <button
    onClick={() => onClick(tab)}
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

// Componente principal
const ParentDashboard = () => {
  const [activeTab, setActiveTab] = useState("inicio");
  const [selectedChild, setSelectedChild] = useState(null);
  const [children, setChildren] = useState([]);
  const [schedule, setSchedule] = useState([]);
  const [exams, setExams] = useState([]);
  const [grades, setGrades] = useState([]);
  const [absences, setAbsences] = useState({});
  const [events, setEvents] = useState([]);
  const [parentMeetings, setParentMeetings] = useState([]);
  const [paymentInfo, setPaymentInfo] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dispatch = useDispatch();
  
  // Obter dados do usuário do estado Redux
  const { currentUser } = useSelector((state) => state.user);
  const userRole = currentUser?.role || "pai";
  const firstLetter = currentUser?.name ? currentUser.name.charAt(0).toUpperCase() : "P";
  const avatar = currentUser?.avatar || null;

  // Carregar utilizador atual
  useEffect(() => {
    const fetchCurrentUser = async () => {
      try {
        const response = await fetch("/api/user/me", { credentials: "include" });
        if (!response.ok) throw new Error("Não autenticado");
        
        const data = await response.json();
        dispatch(
          signInSuccess({
            _id: data._id,
            name: data.username,
            role: data.role,
            avatar: data.avatar
          })
        );
      } catch (err) {
        console.error("Erro ao carregar usuário atual:", err);
        dispatch(signOutUserSuccess());
      }
    };
    
    fetchCurrentUser();
  }, [dispatch]);

  // Carregar dados do dashboard
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Em um cenário real, estas seriam chamadas API
        // Simulamos um pequeno atraso para demonstração
        await new Promise(resolve => setTimeout(resolve, 800));
        
        // Filhos do utilizador
        const mockChildren = [
          { id: 1, name: "Maria Silva", class: "10ºA", avatar: null },
          { id: 2, name: "João Silva", class: "8ºB", avatar: null }
        ];
        
        // Dados mockados para horário
        const mockSchedule = [
          { id: 1, day: "Segunda", time: "08:00 - 09:00", subject: "Matemática", room: "Sala 12", childId: 1 },
          { id: 2, day: "Segunda", time: "09:00 - 10:00", subject: "Português", room: "Sala 15", childId: 1 },
          { id: 3, day: "Segunda", time: "10:00 - 11:00", subject: "Físico-Química", room: "Lab. 1", childId: 1 },
          { id: 4, day: "Segunda", time: "11:00 - 12:00", subject: "Inglês", room: "Sala 10", childId: 1 },
          { id: 5, day: "Terça", time: "08:00 - 09:00", subject: "História", room: "Sala 8", childId: 1 },
          { id: 6, day: "Terça", time: "09:00 - 10:00", subject: "Geografia", room: "Sala 8", childId: 1 },
          { id: 7, day: "Terça", time: "10:00 - 11:00", subject: "Educação Física", room: "Ginásio", childId: 1 },
          { id: 8, day: "Quarta", time: "08:00 - 09:00", subject: "Matemática", room: "Sala 12", childId: 1 },
          { id: 9, day: "Quarta", time: "09:00 - 10:00", subject: "Português", room: "Sala 15", childId: 1 },
          { id: 10, day: "Quarta", time: "10:00 - 11:00", subject: "Biologia", room: "Lab. 2", childId: 1 },
          { id: 11, day: "Quinta", time: "08:00 - 09:00", subject: "Filosofia", room: "Sala 5", childId: 1 },
          { id: 12, day: "Quinta", time: "09:00 - 10:00", subject: "Educação Visual", room: "Sala 7", childId: 1 },
          { id: 13, day: "Quinta", time: "10:00 - 11:00", subject: "TIC", room: "Lab. 3", childId: 1 },
          { id: 14, day: "Sexta", time: "08:00 - 09:00", subject: "Matemática", room: "Sala 12", childId: 1 },
          { id: 15, day: "Sexta", time: "09:00 - 10:00", subject: "Português", room: "Sala 15", childId: 1 },
          { id: 16, day: "Sexta", time: "10:00 - 11:00", subject: "História", room: "Sala 8", childId: 1 },
        ];
        
        // Dados mockados para exames
        const mockExams = [
          { id: 1, subject: "Matemática", date: "15/11/2023", time: "09:00", importance: "alta", childId: 1 },
          { id: 2, subject: "Português", date: "17/11/2023", time: "10:30", importance: "média", childId: 1 },
          { id: 3, subject: "História", date: "20/11/2023", time: "14:00", importance: "alta", childId: 1 },
          { id: 4, subject: "Físico-Química", date: "22/11/2023", time: "11:00", importance: "alta", childId: 1 },
          { id: 5, subject: "Geografia", date: "24/11/2023", time: "09:30", importance: "média", childId: 1 },
        ];
        
        // Dados mockados para notas
        const mockGrades = [
          { id: 1, subject: "Matemática", average: 16, tests: [14, 17, 18], status: "Aprovado", childId: 1 },
          { id: 2, subject: "Português", average: 12, tests: [11, 13, 12], status: "Aprovado", childId: 1 },
          { id: 3, subject: "História", average: 15, tests: [14, 16, 15], status: "Aprovado", childId: 1 },
          { id: 4, subject: "Geografia", average: 13, tests: [12, 14, 13], status: "Aprovado", childId: 1 },
          { id: 5, subject: "Físico-Química", average: 9, tests: [8, 10, 9], status: "Recuperação", childId: 1 },
          { id: 6, subject: "Inglês", average: 17, tests: [16, 18, 17], status: "Aprovado", childId: 1 },
          { id: 7, subject: "Biologia", average: 14, tests: [13, 15, 14], status: "Aprovado", childId: 1 },
          { id: 8, subject: "Educação Física", average: 18, tests: [17, 19, 18], status: "Aprovado", childId: 1 },
        ];
        
        // Dados mockados para faltas
        const mockAbsences = {
          total: 5,
          justified: 3,
          unjustified: 2,
          bySubject: [
            { subject: "Matemática", total: 2, justified: 1, unjustified: 1, childId: 1 },
            { subject: "Português", total: 1, justified: 1, unjustified: 0, childId: 1 },
            { subject: "Físico-Química", total: 2, justified: 1, unjustified: 1, childId: 1 },
          ]
        };
        
        // Dados mockados para eventos
        const mockEvents = [
          { id: 1, title: "Festival de Música", date: "20/11/2023", time: "15:00", description: "Festival anual de música da escola", childIds: [1, 2] },
          { id: 2, title: "Feira de Ciências", date: "25/11/2023", time: "10:00", description: "Exposição de projetos científicos", childIds: [1] },
          { id: 3, title: "Dia do Desporto", date: "30/11/2023", time: "09:00", description: "Competições desportivas entre turmas", childIds: [1, 2] },
        ];
        
        // Dados mockados para reuniões de pais
        const mockParentMeetings = [
          { id: 1, title: "Reunião de Pais - Matemática", date: "18/11/2023", time: "16:00", teacher: "Prof. Silva", childId: 1 },
          { id: 2, title: "Reunião de Pais - História", date: "22/11/2023", time: "17:30", teacher: "Prof. Santos", childId: 1 },
        ];
        
        // Dados mockados para pagamentos
        const mockPaymentInfo = {
          schoolEmail: "financeiro@escola.pt",
          accountNumber: "PT50 1234 5678 9012 3456 7890 1",
          currentMonth: { month: "Novembro 2023", amount: 250, status: "Pendente", dueDate: "20/11/2023" },
          lastPayments: [
            { month: "Outubro 2023", amount: 250, status: "Pago" },
            { month: "Setembro 2023", amount: 250, status: "Pago" },
            { month: "Agosto 2023", amount: 200, status: "Pago" },
          ]
        };
        
        setChildren(mockChildren);
        setSelectedChild(mockChildren[0]);
        setSchedule(mockSchedule);
        setExams(mockExams);
        setGrades(mockGrades);
        setAbsences(mockAbsences);
        setEvents(mockEvents);
        setParentMeetings(mockParentMeetings);
        setPaymentInfo(mockPaymentInfo);
      } catch (err) {
        console.error("Erro ao carregar dados:", err);
        setError("Falha ao carregar os dados. Por favor, tente novamente.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const handleLogout = async () => {
    await fetch("/api/user/signout", {
      method: "POST",
      credentials: "include",
    }).catch(() => {});
    dispatch(signOutUserSuccess());
  };

  const retryLoadingData = () => {
    setError(null);
    setLoading(true);
    // Recriar o useEffect para recarregar os dados
    useEffect(() => {
      const fetchData = async () => {
        // Recarregar dados (código similar ao anterior)
        await new Promise(resolve => setTimeout(resolve, 800));
        // Recarregar os dados mockados novamente
        // ... (o mesmo código de fetchDashboardData)
      };
      fetchData();
    }, []);
  };

  // Filtrar dados pelo filho selecionado
  const filteredExams = selectedChild ? exams.filter(exam => exam.childId === selectedChild.id) : [];
  const filteredGrades = selectedChild ? grades.filter(grade => grade.childId === selectedChild.id) : [];
  const filteredAbsences = selectedChild ? {
    ...absences,
    bySubject: absences.bySubject ? absences.bySubject.filter(subject => subject.childId === selectedChild.id) : []
  } : {};
  const filteredEvents = events.filter(event => event.childIds.includes(selectedChild?.id));
  const filteredParentMeetings = selectedChild ? parentMeetings.filter(meeting => meeting.childId === selectedChild.id) : [];
  const filteredSchedule = selectedChild ? schedule.filter(cls => cls.childId === selectedChild.id) : [];

  // Função para agrupar horário por dia
  const groupScheduleByDay = (schedule) => {
    return schedule.reduce((acc, cls) => {
      if (!acc[cls.day]) {
        acc[cls.day] = [];
      }
      acc[cls.day].push(cls);
      return acc;
    }, {});
  };

  const groupedSchedule = groupScheduleByDay(filteredSchedule);

  // Função para mudar de aba
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  // Renderizar conteúdo de loading
  if (loading) return <LoadingSpinner />;
  
  // Renderizar conteúdo de erro
  if (error) return <ErrorMessage message={error} onRetry={retryLoadingData} />;

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Botão de menu móvel */}
      <button 
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-blue-600 text-white rounded-md"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? 'X' : '☰'}
      </button>

      {/* Overlay para mobile */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <div className={`w-64 bg-white shadow-md fixed lg:static inset-y-0 left-0 z-40 transform ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-300 ease-in-out`}>
        <div className="p-5 border-b">
          <h1 className="text-xl font-bold text-blue-700">Sistema Acadêmico</h1>
          <p className="text-xs text-gray-500">Painel do Encarregado de Educação</p>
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
              <p className="font-medium">{currentUser?.name || "Encarregado Educação"}</p>
              <p className="text-sm text-gray-600 capitalize">{userRole}</p>
            </div>
          </div>
          
          <NavItem 
            icon={<FaChartLine />} 
            label="Início" 
            tab="inicio" 
            active={activeTab === "inicio"} 
            onClick={handleTabChange}
          />
          
          <NavItem 
            icon={<FaBook />} 
            label="Notas" 
            tab="notas" 
            active={activeTab === "notas"} 
            onClick={handleTabChange}
          />
          
          <NavItem 
            icon={<FaClock />} 
            label="Horário" 
            tab="horario" 
            active={activeTab === "horario"} 
            onClick={handleTabChange}
          />
          
          <NavItem 
            icon={<FaClipboardList />} 
            label="Exames" 
            tab="exames" 
            active={activeTab === "exames"} 
            onClick={handleTabChange}
          />
          
          <NavItem 
            icon={<FaExclamationTriangle />} 
            label="Faltas" 
            tab="faltas" 
            active={activeTab === "faltas"} 
            onClick={handleTabChange}
          />
          
          <NavItem 
            icon={<FaCalendarAlt />} 
            label="Eventos" 
            tab="eventos" 
            active={activeTab === "eventos"} 
            onClick={handleTabChange}
          />
          
          <NavItem 
            icon={<FaMoneyBillWave />} 
            label="Pagamentos" 
            tab="pagamentos" 
            active={activeTab === "pagamentos"} 
            onClick={handleTabChange}
          />
        </nav>
      </div>

      {/* Conteúdo Principal */}
      <div className="flex-1 flex flex-col overflow-hidden lg:ml-0 ml-0">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 p-4">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div className="relative w-full lg:w-64">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Pesquisar disciplinas, professores..."
                className="pl-10 pr-4 py-2 w-full rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>

            <div className="flex items-center gap-4 w-full lg:w-auto justify-between lg:justify-end">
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
                  <div className="hidden lg:flex flex-col text-left">
                    <p className="font-medium text-gray-800 text-sm">
                      {currentUser?.name || "Encarregado Educação"}
                    </p>
                    <p className="text-xs text-gray-500 capitalize">
                      {userRole}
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

        {/* Conteúdo principal */}
        <main className="flex-1 overflow-y-auto p-6">
          {/* Seletor de criança */}
          {children.length > 0 && (
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Selecionar Educando:</label>
              <div className="flex flex-wrap gap-3">
                {children.map(child => (
                  <button
                    key={child.id}
                    onClick={() => setSelectedChild(child)}
                    className={`px-4 py-2 rounded-lg border transition-colors ${
                      selectedChild?.id === child.id
                        ? "bg-blue-600 text-white border-blue-600"
                        : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                    }`}
                  >
                    {child.name} - {child.class}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Conteúdo baseado na tab ativa */}
          {activeTab === "inicio" && selectedChild && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Dashboard - {selectedChild.name}</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard
                  icon={<FaBook className="text-xl" />}
                  title="Média Geral"
                  value={(filteredGrades.reduce((sum, grade) => sum + grade.average, 0) / filteredGrades.length).toFixed(1)}
                  color="bg-blue-100 text-blue-600"
                  subtitle={filteredGrades.filter(g => g.status === "Aprovado").length + " aprovadas"}
                />
                
                <StatCard
                  icon={<FaExclamationTriangle className="text-xl" />}
                  title="Faltas Totais"
                  value={filteredAbsences.total || 0}
                  color="bg-red-100 text-red-600"
                  subtitle={filteredAbsences.unjustified + " não justificadas"}
                />
                
                <StatCard
                  icon={<FaClipboardList className="text-xl" />}
                  title="Próximos Exames"
                  value={filteredExams.length}
                  color="bg-yellow-100 text-yellow-600"
                  subtitle={filteredExams.filter(e => e.importance === "alta").length + " prioritários"}
                />
                
                <StatCard
                  icon={<FaCalendarAlt className="text-xl" />}
                  title="Próximos Eventos"
                  value={filteredEvents.length}
                  color="bg-green-100 text-green-600"
                  subtitle="Este mês"
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <h3 className="font-semibold text-gray-800 mb-4">Últimas Notas</h3>
                  <div className="space-y-3">
                    {filteredGrades.slice(0, 3).map(grade => (
                      <div key={grade.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                        <span className="font-medium text-gray-800">{grade.subject}</span>
                        <span className={`text-lg font-bold ${
                          grade.average >= 16 ? 'text-green-600' : 
                          grade.average >= 14 ? 'text-blue-600' : 
                          grade.average >= 10 ? 'text-yellow-600' : 'text-red-600'
                        }`}>
                          {grade.average}
                        </span>
                      </div>
                    ))}
                  </div>
                  <button 
                    onClick={() => setActiveTab("notas")}
                    className="w-full mt-4 text-blue-600 hover:text-blue-800 text-sm font-medium"
                  >
                    Ver todas as notas →
                  </button>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <h3 className="font-semibold text-gray-800 mb-4">Próximos Exames</h3>
                  <div className="space-y-3">
                    {filteredExams.slice(0, 3).map(exam => (
                      <div key={exam.id} className="p-3 bg-gray-50 rounded-lg">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-medium text-gray-800">{exam.subject}</span>
                          <span className={`px-2 py-1 rounded text-xs ${
                            exam.importance === 'alta' ? 'bg-red-100 text-red-800' : 
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {exam.importance}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">{exam.date} • {exam.time}</p>
                      </div>
                    ))}
                  </div>
                  <button 
                    onClick={() => setActiveTab("exames")}
                    className="w-full mt-4 text-blue-600 hover:text-blue-800 text-sm font-medium"
                  >
                    Ver todos os exames →
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === "notas" && selectedChild && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Notas - {selectedChild.name}</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <StatCard
                  icon={<FaGraduationCap className="text-xl" />}
                  title="Média Geral"
                  value={(filteredGrades.reduce((sum, grade) => sum + grade.average, 0) / filteredGrades.length).toFixed(1)}
                  color="bg-blue-100 text-blue-600"
                />
                
                <StatCard
                  icon={<FaCheckCircle className="text-xl" />}
                  title="Disciplinas Aprovadas"
                  value={filteredGrades.filter(g => g.status === "Aprovado").length}
                  color="bg-green-100 text-green-600"
                />
                
                <StatCard
                  icon={<FaTimesCircle className="text-xl" />}
                  title="Em Recuperação"
                  value={filteredGrades.filter(g => g.status !== "Aprovado").length}
                  color="bg-red-100 text-red-600"
                />
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
                <h3 className="font-semibold text-gray-800 mb-4">Notas por Disciplina</h3>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Disciplina</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Testes</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Média</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredGrades.map(grade => (
                        <tr key={grade.id}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{grade.subject}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {grade.tests.join(', ')}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm">
                            <span className={`font-bold ${
                              grade.average >= 16 ? 'text-green-600' : 
                              grade.average >= 14 ? 'text-blue-600' : 
                              grade.average >= 10 ? 'text-yellow-600' : 'text-red-600'
                            }`}>
                              {grade.average}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className={`px-2 py-1 rounded text-xs ${
                              grade.status === "Aprovado" ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                            }`}>
                              {grade.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-semibold text-gray-800 mb-4">Evolução do Desempenho</h3>
                <div className="flex items-center justify-center h-64 bg-gray-50 rounded-lg">
                  <p className="text-gray-500">Gráfico de evolução das notas (seria implementado com uma biblioteca de gráficos)</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "horario" && selectedChild && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Horário - {selectedChild.name}</h2>
              
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
                <h3 className="font-semibold text-gray-800 mb-4">Horário Semanal</h3>
                
                <div className="overflow-x-auto">
                  <table className="min-w-full">
                    <thead>
                      <tr>
                        <th className="px-4 py-2 bg-gray-100 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Hora</th>
                        {['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta'].map(day => (
                          <th key={day} className="px-4 py-2 bg-gray-100 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{day}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {['08:00 - 09:00', '09:00 - 10:00', '10:00 - 11:00', '11:00 - 12:00'].map(timeSlot => (
                        <tr key={timeSlot}>
                          <td className="px-4 py-3 bg-gray-50 text-sm font-medium text-gray-900">{timeSlot}</td>
                          {['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta'].map(day => {
                            const classItem = filteredSchedule.find(cls => cls.day === day && cls.time === timeSlot);
                            return (
                              <td key={day} className="px-4 py-3 border-t border-gray-200">
                                {classItem ? (
                                  <div className="p-2 bg-blue-50 rounded-lg">
                                    <p className="text-sm font-medium text-gray-900">{classItem.subject}</p>
                                    <p className="text-xs text-gray-600">{classItem.room}</p>
                                  </div>
                                ) : (
                                  <span className="text-gray-400">-</span>
                                )}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-semibold text-gray-800 mb-4">Disciplinas</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[...new Set(filteredSchedule.map(cls => cls.subject))].map(subject => {
                    const subjectClasses = filteredSchedule.filter(cls => cls.subject === subject);
                    return (
                      <div key={subject} className="p-4 bg-gray-50 rounded-lg">
                        <h4 className="font-medium text-gray-900 mb-2">{subject}</h4>
                        <p className="text-sm text-gray-600">{subjectClasses.length} aulas por semana</p>
                        <p className="text-xs text-gray-500 mt-1">
                          {[...new Set(subjectClasses.map(cls => cls.day))].join(', ')}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === "exames" && selectedChild && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Exames e Testes - {selectedChild.name}</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <StatCard
                  icon={<FaClipboardList className="text-xl" />}
                  title="Total de Exames"
                  value={filteredExams.length}
                  color="bg-blue-100 text-blue-600"
                />
                
                <StatCard
                  icon={<FaExclamationTriangle className="text-xl" />}
                  title="Prioridade Alta"
                  value={filteredExams.filter(e => e.importance === "alta").length}
                  color="bg-red-100 text-red-600"
                />
                
                <StatCard
                  icon={<FaClock className="text-xl" />}
                  title="Próximos 7 Dias"
                  value={filteredExams.filter(e => {
                    const examDate = new Date(e.date.split('/').reverse().join('-'));
                    const today = new Date();
                    const nextWeek = new Date(today);
                    nextWeek.setDate(today.getDate() + 7);
                    return examDate >= today && examDate <= nextWeek;
                  }).length}
                  color="bg-yellow-100 text-yellow-600"
                />
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
                <h3 className="font-semibold text-gray-800 mb-4">Calendário de Exames</h3>
                
                <div className="space-y-4">
                  {filteredExams.map(exam => (
                    <div key={exam.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-start gap-4">
                        <div className={`p-3 rounded-full ${exam.importance === 'alta' ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-600'}`}>
                          <FaFileAlt className="text-xl" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">{exam.subject}</h4>
                          <p className="text-sm text-gray-600">{exam.date} • {exam.time}</p>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        exam.importance === 'alta' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {exam.importance}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-semibold text-gray-800 mb-4">Preparação para Exames</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Materiais de Estudo</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Fichas de exercícios de Matemática</li>
                      <li>• Resumos de História</li>
                      <li>• Listas de vocabulário de Inglês</li>
                    </ul>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-2">Dicas de Estudo</h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      <li>• Criar um calendário de estudo</li>
                      <li>• Fazer pausas regulares</li>
                      <li>• Rever os testes anteriores</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "faltas" && selectedChild && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Faltas - {selectedChild.name}</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <StatCard
                  icon={<FaExclamationTriangle className="text-xl" />}
                  title="Faltas Totais"
                  value={filteredAbsences.total || 0}
                  color="bg-red-100 text-red-600"
                />
                
                <StatCard
                  icon={<FaCheckCircle className="text-xl" />}
                  title="Faltas Justificadas"
                  value={filteredAbsences.justified || 0}
                  color="bg-green-100 text-green-600"
                />
                
                <StatCard
                  icon={<FaTimesCircle className="text-xl" />}
                  title="Faltas Injustificadas"
                  value={filteredAbsences.unjustified || 0}
                  color="bg-yellow-100 text-yellow-600"
                />
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
                <h3 className="font-semibold text-gray-800 mb-4">Faltas por Disciplina</h3>
                
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Disciplina</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Justificadas</th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Injustificadas</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {filteredAbsences.bySubject && filteredAbsences.bySubject.map((subject, index) => (
                        <tr key={index}>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{subject.subject}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{subject.total}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{subject.justified}</td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{subject.unjustified}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-semibold text-gray-800 mb-4">Justificar Faltas</h3>
                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-3">
                    Para justificar faltas, entre em contacto com a secretaria da escola através do email:
                  </p>
                  <p className="font-medium text-blue-700">secretaria@escola.pt</p>
                  <p className="text-xs text-gray-500 mt-2">
                        Inclua o nome do aluno, data das faltas e motivo da justificação.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "eventos" && selectedChild && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Eventos e Reuniões - {selectedChild.name}</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <StatCard
                  icon={<FaCalendarAlt className="text-xl" />}
                  title="Próximos Eventos"
                  value={filteredEvents.length}
                  color="bg-blue-100 text-blue-600"
                />
                
                <StatCard
                  icon={<FaUserFriends className="text-xl" />}
                  title="Reuniões Marcadas"
                  value={filteredParentMeetings.length}
                  color="bg-green-100 text-green-600"
                />
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
                <h3 className="font-semibold text-gray-800 mb-4">Próximos Eventos</h3>
                
                <div className="space-y-4">
                  {filteredEvents.map(event => (
                    <EventCard key={event.id} event={event} />
                  ))}
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-semibold text-gray-800 mb-4">Reuniões de Pais</h3>
                
                <div className="space-y-4">
                  {filteredParentMeetings.map(meeting => (
                    <MeetingCard key={meeting.id} meeting={meeting} />
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "pagamentos" && (
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Pagamentos</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <StatCard
                  icon={<FaMoneyBillWave className="text-xl" />}
                  title="Mensalidade Atual"
                  value={`€${paymentInfo.currentMonth?.amount || 0}`}
                  color="bg-blue-100 text-blue-600"
                  subtitle={paymentInfo.currentMonth?.status}
                />
                
                <StatCard
                  icon={<FaCheckCircle className="text-xl" />}
                  title="Pagamentos em Dia"
                  value={paymentInfo.lastPayments?.filter(p => p.status === 'Pago').length || 0}
                  color="bg-green-100 text-green-600"
                />
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
                <h3 className="font-semibold text-gray-800 mb-4">Pagamento do Mês Atual</h3>
                
                {paymentInfo.currentMonth && (
                  <PaymentCard payment={paymentInfo.currentMonth} isCurrent={true} />
                )}
                
                <div className="mt-4 flex flex-col sm:flex-row gap-3">
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                    Pagar Agora
                  </button>
                  <button className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50">
                    Download Recibo
                  </button>
                </div>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <h3 className="font-semibold text-gray-800 mb-4">Histórico de Pagamentos</h3>
                
                <div className="space-y-4">
                  {paymentInfo.lastPayments && paymentInfo.lastPayments.map((payment, index) => (
                    <PaymentCard key={index} payment={payment} />
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default ParentDashboard;