import React, { useState } from 'react';
import proyectos from '../datos/proyectos'; 
import './Proyectos.css';

const Proyectos = () => {
  const [hoverIndex, setHoverIndex] = useState(null);

  return (
    <section className="seccion-proyectos">
      <h2>¿Qué podemos hacer con React?</h2>
      <div className="contenedor-proyectos">
        {proyectos.map((proyecto, index) => (
          <div 
            key={index}
            className={`tarjeta-proyecto ${hoverIndex === index ? 'hover' : ''}`}
            onMouseEnter={() => setHoverIndex(index)}
            onMouseLeave={() => setHoverIndex(null)}
          >
            <img src={proyecto.imagen} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Proyectos;
