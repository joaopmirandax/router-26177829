import React, { useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import Rodape from './components/Rodape.jsx';
import Home from './pages/Home.jsx';
import Cadastro from './pages/Cadastro.jsx';
import Visualizacao from './pages/Visualizacao.jsx';
import NaoEncontrada from './pages/NaoEncontrada.jsx';

const AUTOR = 'João Pedro Miranda';
const RA = '26177829';
const TITULO = 'Loja de games — João';

const JOGOS_INICIAIS = [
  { id: 1, titulo: 'Stardew Valley', preco: 24.99, plataforma: 'PC', classificacao: '10 anos' },
  { id: 2, titulo: 'Minecraft', preco: 99.90, plataforma: 'Console', classificacao: '10 anos' },
  { id: 3, titulo: 'Jogo de teste', preco: 12.50, plataforma: 'Mobile', classificacao: RA },
];

export default function App() {
  const [registros, setRegistros] = useState(JOGOS_INICIAIS);
  const quantidade = registros.length;

  function adicionarRegistro(registro) {
    setRegistros(atuais => [...atuais, registro]);
  }

  return (
    <>
      <Navbar title={TITULO} quantidade={quantidade} />
      <main>
        <Routes>
          <Route path="/" element={<Home title={TITULO} autor={AUTOR} quantidade={quantidade} />} />
          <Route path="/jogos/novo" element={<Cadastro registros={registros} adicionarRegistro={adicionarRegistro} />} />
          <Route path="/jogos" element={<Visualizacao title={TITULO} registros={registros} />} />
          <Route path="*" element={<NaoEncontrada />} />
        </Routes>
      </main>
      <Rodape autor={AUTOR} ra={RA} />
    </>
  );
}
