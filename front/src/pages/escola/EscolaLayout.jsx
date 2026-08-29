import React, { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { signOutUserSuccess, signInSuccess } from "../../redux/user/userSlice";
import {
  FaUserTie,
  FaChalkboardTeacher,
  FaUsers,
  FaUserFriends,
  FaSignOutAlt,
  FaTachometerAlt,
  FaChartBar,
  FaCalendarAlt,
  FaChevronDown,
  FaBell,
  FaSearch,
  FaMale,
  FaFemale,
  FaQuestion,
  FaSchool,
  FaMapMarkerAlt,
  FaEdit,
  FaTrash,
  FaPlus,
  FaEye
} from "react-icons/fa";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from "recharts";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

// Componente para Stat Cards
const StatCard = ({ icon, title, value, color, loading }) => (
  <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center transition-all hover:shadow-md">
    <div className={`p-3 rounded-full mb-3 ${color}`}>{icon}</div>
    <h3 className="font-semibold text-gray-600 text-sm mb-1">{title}</h3>
    {loading ? (
      <div className="h-8 w-12 bg-gray-200 animate-pulse rounded"></div>
    ) : (
      <p className="text-2xl font-bold text-gray-800">{value}</p>
    )}
  </div>
);

// Componente para Navigation Items com NavLink
const NavItem = ({ to, icon, label }) => (
  <NavLink
    to={to}
    end
    className={({ isActive }) =>
      `flex items-center gap-3 p-3 rounded-lg transition-colors ${
        isActive
          ? "bg-blue-50 text-blue-600 border-r-4 border-blue-600"
          : "text-gray-600 hover:bg-gray-50"
      }`
    }
  >
    {icon}
    <span className="font-medium">{label}</span>
  </NavLink>
);

// Modal para criar/editar escolas
const EscolaModal = ({ isOpen, onClose, onSave, editingEscola }) => {
  const [formData, setFormData] = useState({
    nome: '',
    provincia: '',
    bairro: '',
    numero_salas: 0,
    total_alunos: 0,
    total_professores: 0
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editingEscola) {
      setFormData({
        nome: editingEscola.nome || '',
        provincia: editingEscola.provincia || '',
        bairro: editingEscola.bairro || '',
        numero_salas: editingEscola.numero_salas || 0,
        total_alunos: editingEscola.total_alunos || 0,
        total_professores: editingEscola.total_professores || 0
      });
    } else {
      setFormData({
        nome: '',
        provincia: '',
        bairro: '',
        numero_salas: 0,
        total_alunos: 0,
        total_professores: 0
      });
    }
  }, [editingEscola, isOpen]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await onSave(formData, editingEscola?.id);
      onClose();
    } catch (error) {
      console.error("Erro ao salvar escola:", error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">
          {editingEscola ? 'Editar Escola' : 'Adicionar Escola'}
        </h2>
        
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Nome da Escola *
            </label>
            <input
              type="text"
              className="w-full p-2 border border-gray-300 rounded"
              value={formData.nome}
              onChange={(e) => setFormData({...formData, nome: e.target.value})}
              required
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Província *
            </label>
            <input
              type="text"
              className="w-full p-2 border border-gray-300 rounded"
              value={formData.provincia}
              onChange={(e) => setFormData({...formData, provincia: e.target.value})}
              required
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Bairro *
            </label>
            <input
              type="text"
              className="w-full p-2 border border-gray-300 rounded"
              value={formData.bairro}
              onChange={(e) => setFormData({...formData, bairro: e.target.value})}
              required
            />
          </div>
          
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Número de Salas *
            </label>
            <input
              type="number"
              className="w-full p-2 border border-gray-300 rounded"
              value={formData.numero_salas}
              onChange={(e) => setFormData({...formData, numero_salas: parseInt(e.target.value)})}
              min="0"
              required
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Total de Alunos
            </label>
            <input
              type="number"
              className="w-full p-2 border border-gray-300 rounded"
              value={formData.total_alunos}
              onChange={(e) => setFormData({...formData, total_alunos: parseInt(e.target.value)})}
              min="0"
            />
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">
              Total de Professores
            </label>
            <input
              type="number"
              className="w-full p-2 border border-gray-300 rounded"
              value={formData.total_professores}
              onChange={(e) => setFormData({...formData, total_professores: parseInt(e.target.value)})}
              min="0"
            />
          </div>
          
          <div className="flex justify-end gap-2">
            <button
              type="button"
              className="bg-gray-300 text-gray-700 px-4 py-2 rounded"
              onClick={onClose}
              disabled={loading}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded"
              disabled={loading}
            >
              {loading ? 'Salvando...' : (editingEscola ? 'Atualizar' : 'Criar')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default function DistritoDashboardLayout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { currentUser } = useSelector((state) => state.user);
  const location = useLocation();

  const [stats, setStats] = useState({
    escolas: 0,
    professores: 0,
    estudantes: 0,
    salas: 0,
  });

  const [genderStats, setGenderStats] = useState({
    masculino: 0,
    feminino: 0,
    outros: 0
  });

  const [events, setEvents] = useState([]);
  const [escolas, setEscolas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [profileOpen, setProfileOpen] = useState(false);
  const [distritoInfo, setDistritoInfo] = useState({});
  const [modalOpen, setModalOpen] = useState(false);
  const [editingEscola, setEditingEscola] = useState(null);

  // Dados mockados para escolas
  const mockEscolas = [
    {
      id: 1,
      nome: "Escola Secundária Central",
      provincia: "Maputo",
      bairro: "Central",
      numero_salas: 25,
      total_alunos: 1200,
      total_professores: 45,
      data_criacao: "2010-05-15"
    },
    {
      id: 2,
      nome: "Escola Primária do Norte",
      provincia: "Maputo",
      bairro: "Alto Maé",
      numero_salas: 15,
      total_alunos: 600,
      total_professores: 22,
      data_criacao: "2005-08-20"
    },
    {
      id: 3,
      nome: "Escola Secundária do Sul",
      provincia: "Maputo",
      bairro: "Malhangalene",
      numero_salas: 20,
      total_alunos: 900,
      total_professores: 35,
      data_criacao: "2012-03-10"
    },
    {
      id: 4,
      nome: "Escola Básica da Matola",
      provincia: "Maputo",
      bairro: "Matola",
      numero_salas: 18,
      total_alunos: 750,
      total_professores: 28,
      data_criacao: "2008-11-05"
    },
    {
      id: 5,
      nome: "Escola Primária da Costa do Sol",
      provincia: "Maputo",
      bairro: "Costa do Sol",
      numero_salas: 12,
      total_alunos: 480,
      total_professores: 18,
      data_criacao: "2015-02-28"
    },
    {
      id: 6,
      nome: "Escola Secundária Polivalente",
      provincia: "Maputo",
      bairro: "Polana",
      numero_salas: 30,
      total_alunos: 1500,
      total_professores: 55,
      data_criacao: "2000-09-12"
    }
  ];

  // Dados mockados para estatísticas
  const mockStats = {
    escolas: 6,
    professores: 203, // Soma dos professores de todas as escolas
    estudantes: 5430, // Soma dos alunos de todas as escolas
    salas: 120 // Soma das salas de todas as escolas
  };

  const mockGenderStats = {
    masculino: 2500,
    feminino: 2930,
    outros: 0
  };

  const mockDistritoInfo = {
    nome: "Distrito de Maputo",
    provincia: "Maputo",
    populacao: "1.200.000",
    area: "347",
    diretor: "Dr. João Silva"
  };

  const mockEvents = [
    {
      id: 1,
      titulo: "Reunião de Planeamento Trimestral",
      descricao: "Reunião com diretores de todas as escolas do distrito",
      data_evento: "2024-03-15"
    },
    {
      id: 2,
      titulo: "Formação de Professores",
      descricao: "Capacitação em novas metodologias de ensino",
      data_evento: "2024-03-20"
    },
    {
      id: 3,
      titulo: "Feira de Ciências Distrital",
      descricao: "Exposição de projetos científicos estudantis",
      data_evento: "2024-04-05"
    }
  ];

  // Carregar utilizador atual
  useEffect(() => {
    // Simular carregamento de dados do usuário
    setTimeout(() => {
      dispatch(
        signInSuccess({
          _id: "1",
          name: "Admin Distrito",
          role: "admin_distrito",
          avatar: "",
          distrito: "1"
        })
      );
    }, 500);
  }, [dispatch]);

  // Fetch dados do distrito (mockados)
  useEffect(() => {
    setLoading(true);
    
    // Simular carregamento de dados
    setTimeout(() => {
      setStats(mockStats);
      setGenderStats(mockGenderStats);
      setDistritoInfo(mockDistritoInfo);
      setEscolas(mockEscolas);
      setEvents(mockEvents);
      setLoading(false);
    }, 1000);
  }, []);

  const handleLogout = async () => {
    await fetch("/api/user/signout", {
      method: "POST",
      credentials: "include",
    }).catch(() => {});
    dispatch(signOutUserSuccess());
    navigate("/signin");
  };

  const handleCreateEscola = async (formData, escolaId = null) => {
    // Simular operação de salvar
    return new Promise((resolve) => {
      setTimeout(() => {
        if (escolaId) {
          // Editar escola existente
          setEscolas(prev => prev.map(esc => 
            esc.id === escolaId ? { ...esc, ...formData } : esc
          ));
        } else {
          // Adicionar nova escola
          const novaEscola = {
            id: Math.max(...escolas.map(e => e.id)) + 1,
            ...formData,
            data_criacao: new Date().toISOString().split('T')[0]
          };
          setEscolas(prev => [...prev, novaEscola]);
        }
        resolve();
      }, 500);
    });
  };

  const handleDeleteEscola = async (escolaId) => {
    if (!window.confirm('Tem certeza que deseja excluir esta escola?')) return;
    
    // Simular exclusão
    setLoading(true);
    setTimeout(() => {
      setEscolas(prev => prev.filter(esc => esc.id !== escolaId));
      setLoading(false);
    }, 500);
  };

  const firstLetter = currentUser?.name
    ? currentUser.name.charAt(0).toUpperCase()
    : "A";
  const userRole = currentUser?.role || "Administrador Distrital";
  const avatar = currentUser?.avatar || "";
  const distritoNome = distritoInfo?.nome || "Distrito";

  // Dados para os gráficos
  const pieData = [
    { name: "Masculino", value: genderStats.masculino },
    { name: "Feminino", value: genderStats.feminino },
    { name: "Outros", value: genderStats.outros },
  ];
  
  const pieColors = ["#3b82f6", "#ec4899", "#94a3b8"];
  
  const barData = [
    { name: "Masculino", total: genderStats.masculino },
    { name: "Feminino", total: genderStats.feminino },
    { name: "Outros", total: genderStats.outros },
  ];

  // Calcular totais para exibição
  const totalGender = genderStats.masculino + genderStats.feminino + genderStats.outros;

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white text-gray-700 flex flex-col shadow-sm border-r border-gray-200">
        <div className="p-5 border-b border-gray-200">
          <h1 className="text-xl font-bold text-blue-700">Sistema Distrital</h1>
          <p className="text-xs text-gray-500">{distritoNome}</p>
        </div>
        <nav className="flex flex-col gap-1 p-4 flex-1">
          <NavItem to="/distrito" icon={<FaTachometerAlt />} label="Dashboard" />
          <NavItem to="/distrito/escolas" icon={<FaSchool />} label="Escolas" />
          <NavItem to="/distrito/professores" icon={<FaChalkboardTeacher />} label="Professores" />
          <NavItem to="/distrito/estudantes" icon={<FaUsers />} label="Estudantes" />
          <NavItem to="/distrito/estatisticas" icon={<FaChartBar />} label="Estatísticas" />
          <NavItem to="/distrito/eventos" icon={<FaCalendarAlt />} label="Eventos" />
          <NavItem to="/distrito/mapas" icon={<FaMapMarkerAlt />} label="Mapa Escolar" />
        </nav>
        <div className="p-4 border-t border-gray-200 text-xs text-gray-500">
          v1.0.0 © 2023 Sistema Distrital
        </div>
      </aside>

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
                      {currentUser?.name || "Administrador"}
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
          {location.pathname === "/distrito" ? (
            <>
              {/* Cabeçalho do Distrito */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-6">
                <h1 className="text-2xl font-bold text-gray-800">Dashboard do Distrito</h1>
                <p className="text-gray-600">
                  {distritoInfo?.nome || distritoNome} - {distritoInfo?.provincia || "Província"}
                </p>
                <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-600">
                  <span>População: {distritoInfo?.populacao || "N/A"}</span>
                  <span>Área: {distritoInfo?.area || "N/A"} km²</span>
                  <span>Diretor: {distritoInfo?.diretor || "N/A"}</span>
                </div>
              </div>

              {/* Estatísticas */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
                <StatCard
                  icon={<FaSchool className="text-white text-xl" />}
                  title="Escolas"
                  value={stats.escolas}
                  color="bg-blue-500"
                  loading={loading}
                />
                <StatCard
                  icon={<FaChalkboardTeacher className="text-white text-xl" />}
                  title="Professores"
                  value={stats.professores}
                  color="bg-green-500"
                  loading={loading}
                />
                <StatCard
                  icon={<FaUsers className="text-white text-xl" />}
                  title="Estudantes"
                  value={stats.estudantes}
                  color="bg-purple-500"
                  loading={loading}
                />
                <StatCard
                  icon={<FaUserFriends className="text-white text-xl" />}
                  title="Salas de Aula"
                  value={stats.salas}
                  color="bg-orange-500"
                  loading={loading}
                />
              </div>

              {/* Gráficos e Calendário */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Gráfico de Pizza */}
                <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <h3 className="font-semibold text-gray-800 mb-4">
                    Distribuição por Gênero (Estudantes)
                  </h3>
                  {totalGender > 0 ? (
                    <div className="h-72">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={pieData}
                            dataKey="value"
                            cx="50%"
                            cy="50%"
                            outerRadius={80}
                            label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                          >
                            {pieData.map((entry, index) => (
                              <Cell
                                key={`cell-${index}`}
                                fill={pieColors[index]}
                              />
                            ))}
                          </Pie>
                          <Tooltip formatter={(value) => [`${value} estudantes`, 'Quantidade']} />
                          <Legend />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  ) : (
                    <div className="h-72 flex flex-col items-center justify-center text-gray-500">
                      <FaQuestion className="text-4xl mb-2" />
                      <p>Nenhum dado de gênero disponível</p>
                    </div>
                  )}
                  <div className="flex flex-wrap justify-center gap-4 mt-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span className="text-sm">Masculino: {genderStats.masculino}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-pink-500 rounded-full"></div>
                      <span className="text-sm">Feminino: {genderStats.feminino}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-slate-400 rounded-full"></div>
                      <span className="text-sm">Outros: {genderStats.outros}</span>
                    </div>
                  </div>
                </div>

                {/* Gráfico de Barras */}
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <h3 className="font-semibold text-gray-800 mb-4">
                    Estudantes por Gênero
                  </h3>
                  {totalGender > 0 ? (
                    <div className="h-72">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={barData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="name" />
                          <YAxis />
                          <Tooltip formatter={(value) => [`${value} estudantes`, 'Quantidade']} />
                          <Legend />
                          <Bar dataKey="total" fill="#3b82f6" />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  ) : (
                    <div className="h-72 flex flex-col items-center justify-center text-gray-500">
                      <FaQuestion className="text-4xl mb-2" />
                      <p>Nenhum dado de gênero disponível</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Calendário e Eventos */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <h3 className="font-semibold text-gray-800 mb-4">Calendário Escolar</h3>
                  <Calendar className="react-calendar-custom mx-auto" />
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <h3 className="font-semibold text-gray-800 mb-4">Próximos Eventos</h3>
                  <div className="space-y-4">
                    {events.slice(0, 5).map((ev) => {
                      const formatarData = (dataString) => {
                        if (!dataString) return "Data não definida";
                        try {
                          const data = new Date(dataString);
                          if (isNaN(data.getTime())) return "Data inválida";
                          return data.toLocaleDateString('pt-BR');
                        } catch (error) {
                          return "Data inválida";
                        }
                      };

                      return (
                        <div key={ev.id} className="p-3 border-l-4 border-blue-500 bg-blue-50 rounded-r-lg">
                          <p className="font-medium text-gray-800">{ev.titulo}</p>
                          <div className="flex flex-col gap-1 mt-2">
                            <p className="text-sm text-gray-600">{ev.descricao}</p>
                            <p className="text-red-700 text-sm font-medium">
                              Início: {formatarData(ev.data_evento)}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                    {events.length === 0 && (
                      <p className="text-gray-500 text-center py-4">Nenhum evento próximo</p>
                    )}
                  </div>
                  <button className="w-full mt-4 text-blue-600 hover:text-blue-800 text-sm font-medium">
                    Ver todos os eventos →
                  </button>
                </div>
              </div>
            </>
          ) : location.pathname === "/distrito/escolas" ? (
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Escolas do Distrito</h2>
                <button 
                  onClick={() => {
                    setEditingEscola(null);
                    setModalOpen(true);
                  }}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-700"
                >
                  <FaPlus className="text-sm" /> Adicionar Escola
                </button>
              </div>
              
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Nome
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Província
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Bairro
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Salas
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Alunos
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Professores
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Ações
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {escolas.map((escola) => (
                      <tr key={escola.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{escola.nome}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-500">{escola.provincia}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-500">{escola.bairro}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-500">{escola.numero_salas}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-500">{escola.total_alunos}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-500">{escola.total_professores}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => {
                                setEditingEscola(escola);
                                setModalOpen(true);
                              }}
                              className="text-blue-600 hover:text-blue-900 p-1"
                              title="Editar"
                            >
                              <FaEdit />
                            </button>
                            <button
                              onClick={() => handleDeleteEscola(escola.id)}
                              className="text-red-600 hover:text-red-900 p-1"
                              title="Excluir"
                            >
                              <FaTrash />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                
                {escolas.length === 0 && !loading && (
                  <div className="text-center py-12 text-gray-500">
                    <FaSchool className="mx-auto text-4xl text-gray-300 mb-4" />
                    <p>Nenhuma escola cadastrada neste distrito</p>
                  </div>
                )}
                
                {loading && (
                  <div className="text-center py-12">
                    <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-blue-500"></div>
                    <p className="mt-2 text-gray-500">Carregando escolas...</p>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <Outlet />
          )}
        </main>
      </div>

      <EscolaModal 
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={handleCreateEscola}
        editingEscola={editingEscola}
      />

      <style jsx>{`
        .react-calendar-custom {
          width: 100%;
          border: none;
          border-radius: 0.5rem;
          box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
          padding: 1rem;
        }
        .react-calendar-custom .react-calendar__tile--active {
          background: #3b82f6;
          color: white;
        }
        .react-calendar-custom .react-calendar__tile--now {
          background: #eff6ff;
          color: #3b82f6;
        }
      `}</style>
    </div>
  );
}