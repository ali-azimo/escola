import React, { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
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
  FaMapMarkerAlt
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

export default function DistritoDashboardLayout() {
  const dispatch = useDispatch();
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
  const [loading, setLoading] = useState(true);
  const [profileOpen, setProfileOpen] = useState(false);
  const [distritoInfo, setDistritoInfo] = useState({});

  // carregar utilizador atual
  useEffect(() => {
    fetch("/api/user/me", { credentials: "include" })
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error("Não autenticado");
      })
      .then((data) => {
        dispatch(
          signInSuccess({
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

  // Fetch dados do distrito (com dados mockados)
  useEffect(() => {
    setLoading(true);

    // Dados mockados conforme solicitado
    const mockData = {
      escolas: 100,
      professores: 200,
      estudantes: 1000,
      salas: 30,
      genero: {
        masculino: 300, // 300 meninos
        feminino: 700,  // 700 meninas
        outros: 0
      },
      distritoInfo: {
        nome: "Distrito Central",
        provincia: "Província Educacional",
        populacao: "125.000",
        area: "350",
        diretor: "Dr. João Silva"
      }
    };

    // Simular carregamento de dados
    setTimeout(() => {
      setStats({
        escolas: mockData.escolas,
        professores: mockData.professores,
        estudantes: mockData.estudantes,
        salas: mockData.salas
      });

      setGenderStats(mockData.genero);
      setDistritoInfo(mockData.distritoInfo);

      // Eventos mockados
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
        },
        {
          id: 4,
          titulo: "Olimpíadas de Matemática",
          descricao: "Competição entre escolas do distrito",
          data_evento: "2024-04-15"
        }
      ];

      setEvents(mockEvents);
      setLoading(false);
    }, 1000);

  }, [currentUser?.distrito]);

  const handleLogout = async () => {
    await fetch("/api/user/signout", {
      method: "POST",
      credentials: "include",
    }).catch(() => {});
    dispatch(signOutUserSuccess());
  };

  const firstLetter = currentUser?.name
    ? currentUser.name.charAt(0).toUpperCase()
    : "U";
  const userRole = currentUser?.role || "Sem perfil";
  const avatar = currentUser?.avatar || "";
  const distritoNome = currentUser?.distrito || "Distrito";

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
          <p className="text-xs text-gray-500">{distritoInfo.nome || distritoNome}</p>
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
                      {currentUser?.name || "Usuário"}
                    </p>
                    <p className="text-xs text-gray-500 capitalize">
                      {userRole} - {distritoInfo.nome || distritoNome}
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
                  {distritoInfo.nome || distritoNome} - {distritoInfo.provincia || "Província"}
                </p>
                <div className="flex flex-wrap gap-4 mt-4 text-sm text-gray-600">
                  <span>População: {distritoInfo.populacao || "N/A"}</span>
                  <span>Área: {distritoInfo.area || "N/A"} km²</span>
                  <span>Diretor: {distritoInfo.diretor || "N/A"}</span>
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
          ) : (
            <Outlet />
          )}
        </main>
      </div>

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