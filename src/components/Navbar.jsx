import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar({ title, quantidade }) {
  return (
    <header>
      <strong>{title}</strong>
      <nav aria-label="Navegação principal">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/jogos/novo">Cadastrar</NavLink>
        <NavLink to="/jogos" end>Jogos <span className="contador">({quantidade})</span></NavLink>
      </nav>
    </header>
  );
}
