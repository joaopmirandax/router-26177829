import React from 'react';
import { Link } from 'react-router-dom';

const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

// O App fornece a constante title e o array de jogos do estado central.
export default function Visualizacao({ title, registros }) {
  return (
    <section>
      <h1>Jogos cadastrados</h1>
      <p>{title}</p>
      {registros.length ? (
        <ul className="jogos">
          {registros.map(registro => (
            <li key={registro.id}>
              <strong>{registro.titulo}</strong> · {moeda.format(registro.preco)} · {registro.plataforma}
              {' · Classificação: '}{registro.classificacao}
            </li>
          ))}
        </ul>
      ) : (
        <p>Nenhum jogo cadastrado. <Link to="/jogos/novo">Cadastrar um jogo</Link></p>
      )}
    </section>
  );
}
