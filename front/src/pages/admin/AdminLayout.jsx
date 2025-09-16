import React, { useEffect, useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { signOutUserSuccess, signInSuccess } from "../../redux/user/userSlice";
import {
  FaMale,
  FaFemale,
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

// Componente para Navigation Items
const NavItem = ({ to, icon, label, isActive }) => (
  <Link
    to={to}
    className={`flex items-center gap-3 p-3 rounded-lg transition-colors ${
      isActive
        ? "bg-blue-50 text-blue-600 border-r-4 border-blue-600"
        : "text-gray-600 hover:bg-gray-50"
    }`}
  >
    {icon}
    <span className="font-medium">{label}</span>
  </Link>
);

export default function DashboardLayout() {
  const dispatch = useDispatch();
  const { currentUser } = useSelector((state) => state.user);
  const location = useLocation();

  const [users, setUsers] = useState({
    admins: 0,
    professores: 0,
    estudantes: 0,
    pais: 0,
  });

  const [genderStats, setGenderStats] = useState({
    meninos: 0,
    meninas: 0,
  });

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [profileOpen, setProfileOpen] = useState(false);

//carregar utilizador atual
  useEffect(() => {
    fetch("/api/user/me", { credentials: "include" })
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error("Não autenticado");
      })
      .then((data) => {
        dispatch(signInSuccess({ name: data.username, role: data.role, avatar: data.avatar }));
      })
      .catch((err) => {
        console.error("Erro ao carregar usuário atual:", err);
        dispatch(signOutUserSuccess());
      });
  }, [dispatch]);

  // Fetch usuários e eventos
  useEffect(() => {
    setLoading(true);
    
    // Buscar usuários
    fetch("/api/user", { credentials: "include" })
      .then((res) => res.json())
      .then((data) => {
        const usersArray = data.data || [];
        let admins = 0,
          professores = 0,
          estudantes = 0,
          pais = 0,
          meninos = 0,
          meninas = 0;

        usersArray.forEach((user) => {
          if (user.role === "admin") admins++;
          if (user.role === "professor") professores++;
          if (user.role === "estudante") estudantes++;
          if (user.role === "pai") pais++;
          if (user.genero === "male") meninos++;
          if (user.genero === "female") meninas++;
        });

        setUsers({ admins, professores, estudantes, pais });
        setGenderStats({ meninos, meninas });
      })
      .catch((err) => console.error("Erro ao buscar usuários:", err));

    // Buscar eventos
    fetch("/api/events", { credentials: "include" })
      .then((res) => res.json())
      .then((data) => {
        setEvents(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Erro ao buscar eventos:", err);
        setLoading(false);
      });
  }, []);

  const handleLogout = () => {
    dispatch(signOutUserSuccess());
  };

  const firstLetter = currentUser?.name
    ? currentUser.name.charAt(0).toUpperCase()
    : "U";
  const userRole = currentUser?.role || "Sem perfil";
  const avatar = currentUser?.avatar || "";

  const pieData = [
    { name: "Meninos", value: genderStats.meninos },
    { name: "Meninas", value: genderStats.meninas },
  ];
  const pieColors = ["#3b82f6", "#ec4899"];
  const barData = [
    { name: "Meninos", total: genderStats.meninos },
    { name: "Meninas", total: genderStats.meninas },
  ];

  // Verificar rota ativa
  const isActiveRoute = (path) => {
    return location.pathname === path;
  };
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white text-gray-700 flex flex-col shadow-sm border-r border-gray-200">
        <div className="p-5 border-b border-gray-200">
          <h1 className="text-xl font-bold text-blue-700">SchoolSystem</h1>
          <p className="text-xs text-gray-500">Sistema de gestão escolar</p>
        </div>
        <nav className="flex flex-col gap-1 p-4 flex-1">
          <NavItem
            to="/dashboard"
            icon={<FaTachometerAlt className="text-lg" />}
            label="Dashboard"
            isActive={isActiveRoute("/dashboard")}
          />
          <NavItem
            to="/dashboard/users"
            icon={<FaUsers className="text-lg" />}
            label="Usuários"
            isActive={isActiveRoute("/dashboard/users")}
          />
          <NavItem
            to="/dashboard/stats"
            icon={<FaChartBar className="text-lg" />}
            label="Estatísticas"
            isActive={isActiveRoute("/dashboard/stats")}
          />
          <NavItem
            to="/dashboard/events"
            icon={<FaCalendarAlt className="text-lg" />}
            label="Eventos"
            isActive={isActiveRoute("/dashboard/events")}
          />
        </nav>
        <div className="p-4 border-t border-gray-200 text-xs text-gray-500">
          v1.0.0 © 2023 SchoolSystem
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
                placeholder="Pesquisar..."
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

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6 bg-gray-50">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
            <p className="text-gray-600">
              Visão geral do sistema e estatísticas
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
            </div>
          ) : (
            <>
              {/* Estatísticas */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
                <StatCard
                  icon={<FaUserTie className="text-white text-xl" />}
                  title="Administradores"
                  value={users.admins}
                  color="bg-blue-500"
                />
                <StatCard
                  icon={<FaChalkboardTeacher className="text-white text-xl" />}
                  title="Professores"
                  value={users.professores}
                  color="bg-green-500"
                />
                <StatCard
                  icon={<FaUsers className="text-white text-xl" />}
                  title="Estudantes"
                  value={users.estudantes}
                  color="bg-purple-500"
                />
                <StatCard
                  icon={<FaUserFriends className="text-white text-xl" />}
                  title="Pais/Responsáveis"
                  value={users.pais}
                  color="bg-orange-500"
                />
              </div>

              {/* Gráficos e Calendário */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Gráfico de Pizza */}
                <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <h3 className="font-semibold text-gray-800 mb-4">
                    Distribuição por Gênero
                  </h3>
                  <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pieData}
                          dataKey="value"
                          cx="50%"
                          cy="50%"
                          outerRadius={80}
                          label
                        >
                          {pieData.map((entry, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={pieColors[index]}
                            />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex justify-center gap-8 mt-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <span className="text-sm">Meninos: {genderStats.meninos}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 bg-pink-500 rounded-full"></div>
                      <span className="text-sm">Meninas: {genderStats.meninas}</span>
                    </div>
                  </div>
                </div>

                {/* Gráfico de Barras */}
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <h3 className="font-semibold text-gray-800 mb-4">
                    Matrículas por Gênero
                  </h3>
                  <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={barData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="total" fill="#3b82f6" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Calendário e Eventos */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <h3 className="font-semibold text-gray-800 mb-4">Calendário</h3>
                  <Calendar className="react-calendar-custom mx-auto" />
                </div>
                
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                  <h3 className="font-semibold text-gray-800 mb-4">Próximos Eventos</h3>
                  <div className="space-y-4">
                    {events.slice(0, 5).map((ev) => (
                      <div key={ev.id} className="p-3 border-l-4 border-blue-500 bg-blue-50 rounded-r-lg">
                        <p className="font-medium text-gray-800">{ev.title}</p>
                        <p className="text-sm text-gray-500">{ev.date}</p>
                      </div>
                    ))}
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