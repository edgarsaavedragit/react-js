import React from 'react';
import elementosMenu from '../datos/menu'; 
import './Menu.css';

const Menu = () => {
  return (
    <nav className="menu">
      <div className="titulo-menu">React JS</div>
      <ul className="items-menu">
        {elementosMenu.map((item, index) => (
          <li key={index}>
            <a 
              href={item.enlace} 
              target={item.externo ? "_blank" : "_self"}
              rel={item.externo ? "noopener noreferrer" : ""}
            >
              {item.texto}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Menu;
