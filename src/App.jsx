import React from 'react';
import Menu from './components/menu';
import Carrusel from './components/Carrusel';
import FechaHora from './components/FechaHora';
import Caracteristicas from './components/Caracteristicas';
import Proyectos from './components/Proyectos';
import RedesSociales from './components/RedesSociales';
import './App.css';

function App() {
  return (
    <div className="aplicacion">
      <Menu />
      <Carrusel />
      <FechaHora />
      <Caracteristicas />
      <Proyectos />
      <RedesSociales />
    </div>
  );
}

export default App;