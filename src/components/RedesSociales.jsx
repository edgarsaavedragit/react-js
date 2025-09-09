import React from 'react';
import redesSociales from '../datos/redes';
import './RedesSociales.css';

const RedesSociales = () => {
  return (
    <div className="contenedor-redes">
      <h3>Síguenos</h3>
      <div className="iconos-redes">
        {redesSociales.map((red, index) => (
          <a
            key={index}
            href={red.enlace}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img src={red.imagen} alt="Red social" />
          </a>
        ))}
      </div>
    </div>
  );
};

export default RedesSociales;
