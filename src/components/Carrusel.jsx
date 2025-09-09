import React, { useState, useEffect } from 'react';
import imagenesCarrusel from '../datos/carrusel';
import './Carrusel.css';

const Carrusel = () => {
  const [indiceActual, setIndiceActual] = useState(0);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setIndiceActual((prev) => (prev + 1) % imagenesCarrusel.length);
    }, 3000);
    return () => clearInterval(intervalo);
  }, []);

  return (
    <div className="contenedor-carrusel">
      <img src={imagenesCarrusel[indiceActual]} alt="Banner" />
    </div>
  );
};

export default Carrusel;
