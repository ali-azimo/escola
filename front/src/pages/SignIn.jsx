import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation } from "react-router-dom";
import {
  signInStart,
  signInSuccess,
  signInFailure,
} from "../redux/user/userSlice.js";
import { FaInfoCircle, FaEye, FaEyeSlash, FaHome, FaGraduationCap, FaUser } from "react-icons/fa";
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
      distrito: "/provincias",
      escola: "/escolas",
      professor: "/professor",
      aluno: "/estudante",
      pais: "encaregados",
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
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
        {/* Cabeçalho com tema escolar */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <div className="absolute top-2 left-10">
              <FaGraduationCap size={30} />
            </div>
            <div className="absolute top-8 right-12">
              <FaUser size={24} />
            </div>
            <div className="absolute bottom-5 left-16">
              <FaUser size={20} />
            </div>
          </div>
          
          <Link to="/" className="inline-flex items-center gap-3 text-white mb-4 relative z-10">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-white text-blue-700 shadow-md">
              <FaGraduationCap className="text-xl" />
            </span>
            <span className="text-xl font-bold tracking-tight">Sistema Escolar</span>
          </Link>
          
          <h2 className="mt-4 text-2xl font-bold text-white">Acesso ao Sistema</h2>
          <p className="text-blue-100 mt-2 text-sm">Entre com suas credenciais para continuar</p>
        </div>
        
        <div className="p-6 md:p-8">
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
                  <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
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
                  <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                  </svg>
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
            
            <div className="flex justify-end text-sm">
              <a href="#" className="font-medium text-blue-600 hover:text-blue-500 transition-colors">
                Esqueceu sua palavra-passe?
              </a>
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
          
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              © {new Date().getFullYear()} Sistema Escolar. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}