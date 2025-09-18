import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

export default function AdminDashboard() {
  const { currentUser } = useSelector((state) => state.user);

  // Estados do formulário
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [genero, setGenero] = useState("male");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("aluno");
  const [phone, setPhone] = useState("");
  const [provNome, setProvNome] = useState("");
  const [provDistrito, setProvDistrito] = useState("");
  const [provBairro, setProvBairro] = useState("");
  const [escNome, setEscNome] = useState("");

  // Listas
  const [usuarios, setUsuarios] = useState([]);
  const [escolas, setEscolas] = useState([]);
  const [editUserId, setEditUserId] = useState(null);
  const [activeTab, setActiveTab] = useState("usuarios");
  const [loading, setLoading] = useState(false);

  // Buscar dados
  const fetchUsuarios = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/escolas", {
        credentials: "include",
        headers: {
          Authorization: "Bearer " + currentUser?.token,
        },
      });
      const data = await res.json();

      const allUsers = data.flatMap((esc) =>
        esc.users.map((u) => ({ ...u, escola: esc.nome, provincia: esc.provincia }))
      );
      setUsuarios(allUsers);
      setEscolas(data);
    } catch (err) {
      console.error("Erro ao buscar dados:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsuarios();
  }, []);

  // DELETE Usuário
  const handleDeleteUsuario = async (id) => {
    if (!window.confirm("Tem certeza que deseja deletar este usuário?")) return;
    try {
      await fetch(`/api/escolas/${id}`, {
        method: "DELETE",
        credentials: "include",
        headers: { Authorization: "Bearer " + currentUser?.token },
      });
      fetchUsuarios();
    } catch (err) {
      console.error("Erro ao deletar usuário:", err);
    }
  };

  // EDIT
  const handleEditUsuario = (u) => {
    setEditUserId(u.id);
    setUsername(u.username);
    setEmail(u.email);
    setGenero(u.genero);
    setRole(u.role);
    setPhone(u.phone);
    setPassword("");
    setProvNome(u.provincia?.nome || "");
    setProvDistrito(u.provincia?.distrito || "");
    setProvBairro(u.provincia?.bairro || "");
    setEscNome(u.escola || "");
    setActiveTab("formulario");
  };

  // CREATE/UPDATE
  const handleCadastroGeral = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        username,
        email,
        genero,
        password,
        role,
        phone,
        provincia: { nome: provNome, distrito: provDistrito, bairro: provBairro },
        escola: { nome: escNome },
      };

      let res;
      if (editUserId) {
        res = await fetch(`/api/escolas/${editUserId}`, {
          method: "PUT",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + currentUser?.token,
          },
          body: JSON.stringify(payload),
        });
      } else {
        res = await fetch("/api/escolas", {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
            Authorization: "Bearer " + currentUser?.token,
          },
          body: JSON.stringify(payload),
        });
      }

      if (!res.ok) throw new Error("Erro no cadastro");

      // Reset
      setEditUserId(null);
      setUsername("");
      setEmail("");
      setGenero("male");
      setPassword("");
      setRole("aluno");
      setPhone("");
      setProvNome("");
      setProvDistrito("");
      setProvBairro("");
      setEscNome("");

      fetchUsuarios();
      alert(editUserId ? "Usuário atualizado com sucesso!" : "Cadastro realizado com sucesso!");
    } catch (err) {
      alert("Erro: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Cancelar edição
  const cancelEdit = () => {
    setEditUserId(null);
    setUsername("");
    setEmail("");
    setGenero("male");
    setPassword("");
    setRole("aluno");
    setPhone("");
    setProvNome("");
    setProvDistrito("");
    setProvBairro("");
    setEscNome("");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Painel Administrativo</h1>
          <p className="text-gray-600 mt-2">Gerencie usuários, escolas e províncias</p>
        </header>

        {/* Tabs de Navegação */}
        <div className="bg-white rounded-lg shadow mb-8">
          <div className="flex border-b">
            <button
              className={`px-6 py-3 font-medium ${activeTab === "formulario" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-500"}`}
              onClick={() => setActiveTab("formulario")}
            >
              {editUserId ? "Editar Usuário" : "Novo Cadastro"}
            </button>
            <button
              className={`px-6 py-3 font-medium ${activeTab === "usuarios" ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-500"}`}
              onClick={() => setActiveTab("usuarios")}
            >
              Lista de Usuários
            </button>
          </div>
        </div>

        {/* Conteúdo baseado na tab ativa */}
        {activeTab === "formulario" && (
          <section className="bg-white rounded-lg shadow p-6 mb-8">
            <h2 className="text-xl font-bold mb-6 text-gray-800">
              {editUserId ? "Editar Usuário" : "Cadastro Geral"}
            </h2>
            
            <form onSubmit={handleCadastroGeral} className="space-y-6">
              {/* Dados Pessoais */}
              <div>
                <h3 className="text-lg font-medium text-gray-700 mb-4">Dados Pessoais</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Username</label>
                    <input
                      placeholder="Nome de usuário"
                      value={username}
                      onChange={e => setUsername(e.target.value)}
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                      type="email"
                      placeholder="Email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Gênero</label>
                    <select
                      value={genero}
                      onChange={e => setGenero(e.target.value)}
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="male">Masculino</option>
                      <option value="female">Feminino</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      {editUserId ? "Nova Senha (opcional)" : "Senha"}
                    </label>
                    <input
                      type="password"
                      placeholder="Senha"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      required={!editUserId}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Função</label>
                    <select
                      value={role}
                      onChange={e => setRole(e.target.value)}
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="pai">Pai</option>
                      <option value="admin">Admin</option>
                      <option value="distrito">Distrito</option>
                      <option value="escola">Escola</option>
                      <option value="professor">Professor</option>
                      <option value="aluno">Aluno</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Telefone</label>
                    <input
                      placeholder="Telefone"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* Província */}
              <div>
                <h3 className="text-lg font-medium text-gray-700 mb-4">Província</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nome</label>
                    <input
                      placeholder="Nome da província"
                      value={provNome}
                      onChange={e => setProvNome(e.target.value)}
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Distrito</label>
                    <input
                      placeholder="Distrito"
                      value={provDistrito}
                      onChange={e => setProvDistrito(e.target.value)}
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Bairro</label>
                    <input
                      placeholder="Bairro"
                      value={provBairro}
                      onChange={e => setProvBairro(e.target.value)}
                      className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* Escola */}
              <div>
                <h3 className="text-lg font-medium text-gray-700 mb-4">Escola</h3>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nome</label>
                  <input
                    placeholder="Nome da escola"
                    value={escNome}
                    onChange={e => setEscNome(e.target.value)}
                    className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>

              {/* Botões */}
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center"
                >
                  {loading ? (
                    <span>Processando...</span>
                  ) : editUserId ? (
                    "Salvar Alterações"
                  ) : (
                    "Cadastrar Tudo"
                  )}
                </button>
                
                {editUserId && (
                  <button
                    type="button"
                    onClick={cancelEdit}
                    className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </form>
          </section>
        )}

        {/* Lista de Usuários */}
        {activeTab === "usuarios" && (
          <section className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">Lista de Usuários</h2>
              <button
                onClick={() => setActiveTab("formulario")}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Novo Usuário
              </button>
            </div>

            {loading ? (
              <div className="text-center py-8">
                <p>Carregando usuários...</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Username</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Gênero</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Função</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Telefone</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Escola</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Província</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {usuarios.map(u => (
                      <tr key={u.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{u.username}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{u.email}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{u.genero === 'male' ? 'Masculino' : 'Feminino'}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            u.role === 'admin' ? 'bg-purple-100 text-purple-800' :
                            u.role === 'professor' ? 'bg-blue-100 text-blue-800' :
                            u.role === 'pai' ? 'bg-green-100 text-green-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{u.phone}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{u.escola}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{u.provincia?.nome}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex space-x-2">
                            <button
                              onClick={() => handleEditUsuario(u)}
                              className="text-blue-600 hover:text-blue-900"
                            >
                              Editar
                            </button>
                            <button
                              onClick={() => handleDeleteUsuario(u.id)}
                              className="text-red-600 hover:text-red-900"
                            >
                              Deletar
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}