import React from 'react';

// O App fornece o nome do sistema, o autor e a quantidade atual de registros.
export default function Home({ title, autor, quantidade }) {
  return (
    <section>
      <h1>{title}</h1>
      <p>Desenvolvido por {autor}.</p>
      <p>Registros cadastrados: <strong>{quantidade}</strong></p>
    </section>
  );
}
