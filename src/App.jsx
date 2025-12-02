import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Inicio from './pages/Inicio';
import Actividad from './pages/Actividad';
import Actividades from './pages/Actividades';
import Noticias from './pages/Noticias';
import SobreNosotros from './pages/SobreNosotros';
import Donar from './pages/Donar';
import ABM from './pages/ABM';
import Login from './pages/Login';
import Noticia from './pages/Noticia';

function ProtectedRoute({ children }) {
  const isAuth = localStorage.getItem('isAuth') === 'true';
  return isAuth ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Inicio/>}> </Route>
          <Route path="/actividades" element={<Actividades/>}> </Route>
          <Route path="/noticias" element={<Noticias/>}> </Route>
          <Route path="/sobreNosotros" element={<SobreNosotros/>}> </Route>
          <Route path="/donar" element={<Donar/>}> </Route>
          <Route path="/login" element={<Login/>}> </Route>
          <Route path="/noticia/:id" element={<Noticia/>}> </Route>
          <Route path="/actividad/:id" element={<Actividad/>}> </Route>
          <Route
            path="/abm"
            element={(
              <ProtectedRoute>
                <ABM />
              </ProtectedRoute>
            )}
          >
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;