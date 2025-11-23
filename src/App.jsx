import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Inicio from './pages/Inicio';
import Actividades from './pages/Actividades';
import Noticias from './pages/Noticias';
import SobreNosotros from './pages/SobreNosotros';
import Donar from './pages/Donar';
import ABM from './pages/ABM';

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
          <Route path="/abm" element={<ABM/>}> </Route>
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;