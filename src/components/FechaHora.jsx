import React, { useState, useEffect } from 'react';
import './FechaHora.css';

const FechaHora = () => {
  const [fechaHora, setFechaHora] = useState(new Date());

  useEffect(() => {
    const intervalo = setInterval(() => {
      setFechaHora(new Date());
    }, 1000);
    return () => clearInterval(intervalo);
  }, []);

  const formatearTiempo = (valor) => valor < 10 ? `0${valor}` : valor;

  return (
    <div className="contenedor-fecha-hora">
      <div className="hora-actual">
        {formatearTiempo(fechaHora.getHours())}:
        {formatearTiempo(fechaHora.getMinutes())}:
        {formatearTiempo(fechaHora.getSeconds())}
      </div>
      <div className="fecha-actual">
        {fechaHora.toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
      </div>
    </div>
  );
};

export default FechaHora;