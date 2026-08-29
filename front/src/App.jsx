import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import PrivateRoute from "./components/PrivateRoute.jsx";
import SignIn from "./pages/SignIn.jsx";
import AdminLayout from "./pages/admin/AdminLayout.jsx";
import Eventos from "./pages/admin/Eventos.jsx";
import Perfil from "./pages/admin/Perfil.jsx";
import Escola from "./pages/admin/Escola.jsx";
import Setting from "./pages/admin/Setting.jsx";

import DistritoLayout from "./pages/distrito/DistritoLayout.jsx";
import EventosDist from "./pages/distrito/EventosDist.jsx";
import PerfilDist from "./pages/distrito/PerfilDist.jsx";
import EscolaDist from "./pages/distrito/EscolaDist.jsx";
import Professores from "./pages/distrito/Professores.jsx";
import EstudantesDist from "./pages/distrito/Estudantes.jsx";
import EstatisticasDist from "./pages/distrito/Estatisticas.jsx";
import SettingDist from "./pages/distrito/SettingDist.jsx";

import EscolaLayout from "./pages/escola/EscolaLayout.jsx";
import EscolaCont from "./pages/escola/EscolaCont.jsx";
import PerfilEscola from "./pages/escola/PerfilEscola.jsx";
import EventosEscola from "./pages/escola/EventosEsco.jsx";
import Estudantes from "./pages/escola/Estudantes.jsx";
import Professore from "./pages/escola/Professore.jsx";
import Estatistica from "./pages/escola/Estatistica.jsx";
import Mapas from "./pages/escola/Mapas.jsx";
import SettingEscola from "./pages/escola/SettingEscola.jsx";

import ProfessorLayout from "./pages/Professor/ProfessorLayout.jsx";
import EstudanteLayout from "./pages/estudante/EstudanteLayout.jsx";
import PaiLayout from "./pages/pai/PaiLayout.jsx";

function App() {
  return (
    <BrowserRouter>
      <main className=''>
        <Routes>
          {/* Página inicial redireciona para SignIn */}
          <Route path="/" element={<Navigate to="/signin" replace />} />

          {/* Públicas */}
          <Route path="/signin" element={<SignIn />} />

          {/* Privadas (autenticadas + role) */}
          <Route path="/admin" element={<PrivateRoute allowedRoles={["admin"]}><AdminLayout /></PrivateRoute>}>
              <Route path="eventos" element={<Eventos />} />
              <Route path="perfil" element={<Perfil />} />
              <Route path="setting" element={<Setting />} />
              <Route path="escolas" element={<Escola />} />
          </Route>

          <Route path="/distrito" element={<PrivateRoute allowedRoles={["admin", "distrito"]}><DistritoLayout /></PrivateRoute>}>
              <Route path="eventos" element={<EventosDist />} />
              <Route path="perfil" element={<PerfilDist />} />
              <Route path="setting" element={<SettingDist />} />
              <Route path="escolas" element={<EscolaDist />} />
              <Route path="professores" element={<Professores />} />
              <Route path="estudantes" element={<EstudantesDist />} />
              <Route path="estatisticas" element={<EstatisticasDist />} />
          </Route>

          <Route path="/escola" element={<PrivateRoute allowedRoles={["admin", "distrito", "escola"]}><EscolaLayout /></PrivateRoute>}>
              <Route path="eventos" element={<EventosEscola />} />
              <Route path="perfil" element={<PerfilEscola />} />
              <Route path="setting" element={<SettingEscola />} />
              <Route path="escolas" element={<EscolaCont />} />
              <Route path="estudantes" element={<Estudantes />} />
              <Route path="professores" element={<Professore />} />
              <Route path="estatisticas" element={<Estatistica />} />
              <Route path="mapas" element={<Mapas />} />
          </Route>

          <Route path="/professor" element={<PrivateRoute allowedRoles={["professor"]}><ProfessorLayout /></PrivateRoute>} />

          <Route path="/estudante" element={<PrivateRoute allowedRoles={["aluno"]}><EstudanteLayout /></PrivateRoute>} />

          <Route path="/pai" element={<PrivateRoute allowedRoles={["pai"]}><PaiLayout /></PrivateRoute>} />

          {/* 404 */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;