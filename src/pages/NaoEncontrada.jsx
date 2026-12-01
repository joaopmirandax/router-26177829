import React from 'react';
import { Link, useLocation } from 'react-router-dom';

// Esta página consulta o caminho atual diretamente no React Router.
export default function NaoEncontrada() {
  const { pathname } = useLocation();

  return (
    <section>
      <h1>Página não encontrada</h1>
      <p>Caminho acessado: <code>{pathname}</code></p>
      <Link to="/">Voltar para a Home</Link>
    </section>
  );
}
