import React from 'react';
import caracteristicas from '../datos/caracteristicas'; 
import './Caracteristicas.css';

const Caracteristicas = () => {
  return (
    <section className="seccion-caracteristicas">
      <h2>Características de React</h2>
      <div className="contenedor-caracteristicas">
        {caracteristicas.map((item, index) => (
          <div key={index} className="tarjeta-caracteristica">
            <img src={item.imagen} alt={item.titulo} />
            <h3>{item.titulo}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Caracteristicas;
