import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet, useLocation } from "react-router-dom";

export default function PrivateRoute({ children, allowedRoles }) {
  const { currentUser } = useSelector((state) => state.user);
  const location = useLocation();

  if (!currentUser) {
    // Usuário não autenticado - redirecionar para login
    return <Navigate to="/signin" state={{ from: location }} replace />;
  }

  // Extrair o role do usuário (diferentes formas de armazenamento)
  const userRole =
    currentUser.role ||
    (currentUser.user && currentUser.user.role) ||
    (currentUser.data && currentUser.data.role) ||
    "user";

  // Se allowedRoles foi especificado, verificar permissão
  if (allowedRoles && allowedRoles.length > 0) {
    if (!allowedRoles.includes(userRole)) {
      // Usuário não tem permissão - redirecionar para a sua área
      const redirectByRole = {
        admin: "/admin",
        distrito: "/distrito",
        escola: "/escola",
        professor: "/professor",
        aluno: "/estudante",
        pai: "/pai",
      };
      return <Navigate to={redirectByRole[userRole] || "/signin"} replace />;
    }
  }

  // Usuário autenticado e com permissão
  return children ? children : <Outlet />;
}