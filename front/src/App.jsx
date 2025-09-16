import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import PrivateRoute from "./components/PrivateRoute.jsx";
import SignIn from "./pages/SignIn.jsx";
import AdminLayout from "./pages/admin/AdminLayout.jsx";


function App() {
  return (
    <BrowserRouter>
      <main className=''>
        <Routes>
          {/* Página inicial redireciona para SignIn */}
        <Route path="/" element={<Navigate to="/signin" replace />} />

          {/* Públicas */}
          <Route path="/signin" element={<SignIn />} />

          {/* Privadas */}
            <Route element={<PrivateRoute />}>

          <Route path="/admin" element={<AdminLayout />}>
          
          </Route>

          </Route>
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
