import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import {
  signInStart,
  signInSuccess,
  signInFailure,
} from "../redux/user/userSlice.js";
import { 
  FaInfoCircle, 
  FaEye, 
  FaEyeSlash, 
  FaHome, 
  FaGraduationCap, 
  FaUser, 
  FaEnvelope, 
  FaLock,
  FaBookOpen,
  FaChalkboardTeacher,
  FaUserFriends
} from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const { loading, error } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const extractUserRole = (data) => {
    if (data.role) return data.role;
    if (data.user && data.user.role) return data.user.role;
    if (data.data && data.data.role) return data.data.role;
    if (data.userData && data.userData.role) return data.userData.role;
    return "user";
  };

  const determineRedirectPath = (userRole) => {
    const redirectPaths = {
      admin: "/admin",
      distrito: "/distrito",
      escola: "/escola",
      professor: "/professor",
      aluno: "/estudante",
      pai: "/pai",
      default: "/"
    };
    return redirectPaths[userRole] || redirectPaths.default;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(signInStart());
    
    try {
      const res = await fetch("/api/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
        credentials: "include"
      });
      
      const data = await res.json();
      
      if (!res.ok) {
        const errorMessage = data.message || data.error || "Credenciais inválidas";
        throw new Error(errorMessage);
      }
      
      const userRole = extractUserRole(data);
      dispatch(signInSuccess(data));
      
      setTimeout(() => {
        const redirectPath = determineRedirectPath(userRole);
        navigate(redirectPath, { replace: true });
      }, 100);
      
    } catch (err) {
      dispatch(signInFailure(err.message || "Erro ao fazer login. Verifique suas credenciais."));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 px-4 py-8">
      <div className="w-full max-w-4xl flex flex-col md:flex-row rounded-2xl shadow-2xl overflow-hidden">
        {/* Painel lateral com informações */}
        <div className="w-full md:w-2/5 bg-gradient-to-b from-blue-600 to-indigo-700 p-8 text-white flex flex-col justify-between">
          <div>
            <Link to="/" className="inline-flex items-center gap-3 text-white mb-8">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-white text-blue-700 shadow-md">
                <FaGraduationCap className="text-xl" />
              </span>
              <span className="text-xl font-bold tracking-tight">Sistema Escolar</span>
            </Link>
            
            <h2 className="text-2xl font-bold mt-10 mb-4">Bem-vindo de volta!</h2>
            <p className="text-blue-100 mb-6">
              Acesse sua conta para gerenciar atividades, visualizar notas e acompanhar o desempenho escolar.
            </p>
            
            <div className="space-y-4 mt-8">
              <div className="flex items-center">
                <div className="bg-blue-500 p-2 rounded-lg mr-3">
                  <FaUserFriends className="text-sm" />
                </div>
                <span>Acesso para todos os perfis</span>
              </div>
              <div className="flex items-center">
                <div className="bg-blue-500 p-2 rounded-lg mr-3">
                  <FaBookOpen className="text-sm" />
                </div>
                <span>Conteúdo educacional</span>
              </div>
              <div className="flex items-center">
                <div className="bg-blue-500 p-2 rounded-lg mr-3">
                  <FaChalkboardTeacher className="text-sm" />
                </div>
                <span>Plataforma integrada</span>
              </div>
            </div>
          </div>
          
          <div className="mt-8 text-blue-200 text-sm">
            <p>Precisa de ajuda? <a href="#" className="text-white font-medium underline">Contate o suporte</a></p>
          </div>
        </div>
        
        {/* Formulário de login */}
        <div className="w-full md:w-3/5 bg-white p-8 md:p-10 flex flex-col justify-center">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Acesso ao Sistema</h2>
            <p className="text-gray-600 mt-2">Entre com suas credenciais para continuar</p>
          </div>
          
          {/* Mensagem de sucesso ao redirecionar do cadastro */}
          {location.state?.message && (
            <div className="rounded-xl bg-green-50 p-4 mb-5 border border-green-200 flex items-start">
              <FaInfoCircle className="text-green-500 mt-0.5 mr-3 flex-shrink-0" />
              <p className="text-sm text-green-700">{location.state.message}</p>
            </div>
          )}
          
          <form className="space-y-5" onSubmit={handleSubmit}>
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Email Institucional
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaEnvelope className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 pl-10 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors"
                  placeholder="seu.email@escola.com"
                />
              </div>
            </div>
            
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Palavra-passe
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FaLock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 pl-10 shadow-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-colors pr-12"
                  placeholder="Sua palavra-passe"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? 
                    <FaEyeSlash className="text-gray-500 hover:text-gray-700 transition-colors" /> : 
                    <FaEye className="text-gray-500 hover:text-gray-700 transition-colors" />
                  }
                </button>
              </div>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  name="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700">
                  Lembrar-me
                </label>
              </div>
              
              <div className="text-sm">
                <a href="#" className="font-medium text-blue-600 hover:text-blue-500 transition-colors">
                  Esqueceu sua palavra-passe?
                </a>
              </div>
            </div>
            
            {error && (
              <div className="rounded-xl bg-red-50 p-4 border border-red-200 flex items-start">
                <FaInfoCircle className="text-red-500 mt-0.5 mr-3 flex-shrink-0" />
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}
            
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-700 px-4 py-3 text-white font-semibold shadow-md hover:from-blue-700 hover:to-indigo-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-70 transition-all duration-200 flex justify-center items-center"
            >
              {loading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Autenticando...
                </>
              ) : "Iniciar Sessão"}
            </button>
          </form>
          
          <div className="mt-8 pt-5 border-t border-gray-200">
            <p className="text-center text-sm text-gray-600">
              © {new Date().getFullYear()} Sistema Escolar. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}