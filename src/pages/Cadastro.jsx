import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const PLATAFORMAS = ['PC', 'Console', 'Mobile'];
const CAMPOS_INICIAIS = { titulo: '', preco: '', plataforma: '', classificacao: '' };

export default function Cadastro({ registros, adicionarRegistro }) {
  // O App passa a lista atual para conferir os títulos e a função que inclui o novo jogo.
  const [campos, setCampos] = useState(CAMPOS_INICIAIS);
  const [erro, setErro] = useState('');
  const navigate = useNavigate();

  // O nome do campo indica qual valor do formulário deve ser atualizado.
  function alterarCampo(evento) {
    const { name, value } = evento.target;
    setCampos(atuais => ({ ...atuais, [name]: value }));
    setErro('');
  }

  // Confere os dados, envia o jogo para o App e abre a lista após salvar.
  function salvar(evento) {
    evento.preventDefault();
    const titulo = campos.titulo.trim();
    const classificacao = campos.classificacao.trim();
    const preco = Number(campos.preco);

    if (!titulo || !campos.preco || !campos.plataforma || !classificacao || !Number.isFinite(preco)) {
      setErro('Preencha os quatro campos com dados válidos.');
      return;
    }

    const tituloNormalizado = titulo.toLocaleLowerCase('pt-BR');
    if (registros.some(jogo => jogo.titulo.trim().toLocaleLowerCase('pt-BR') === tituloNormalizado)) {
      setErro('Já existe um jogo cadastrado com esse título.');
      return;
    }

    adicionarRegistro({ ...campos, id: Date.now(), titulo, preco, classificacao });
    navigate('/jogos');
  }

  return (
    <section>
      <h1>Cadastrar jogo</h1>
      <form onSubmit={salvar}>
        <label>
          Título
          <input name="titulo" value={campos.titulo} onChange={alterarCampo} required />
        </label>
        <label>
          Preço (R$)
          <input name="preco" type="number" step="0.01" value={campos.preco} onChange={alterarCampo} required />
        </label>
        <label>
          Plataforma
          <select name="plataforma" value={campos.plataforma} onChange={alterarCampo} required>
            <option value="">Selecione</option>
            {PLATAFORMAS.map(plataforma => <option key={plataforma}>{plataforma}</option>)}
          </select>
        </label>
        <label>
          Classificação etária
          <input name="classificacao" value={campos.classificacao} onChange={alterarCampo} required />
        </label>
        {erro && <p className="erro" role="alert">{erro}</p>}
        <button type="submit">Salvar</button>
      </form>
    </section>
  );
}
