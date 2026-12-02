import React from "react";

export default function CartaoProjeto({ projeto, aberto, aoAlternar }) {
  const idDetalhes = "detalhes-" + projeto.id;

  return (
    <article className="cartao">
      <p className="rotulo">{projeto.tipo}</p>
      <h3>{projeto.titulo}</h3>
      <p className="resumo">{projeto.resumo}</p>
      <ul className="tecnologias" aria-label="Tecnologias do projeto">
        {projeto.tecnologias.map(function (tecnologia) {
          return <li key={tecnologia}>{tecnologia}</li>;
        })}
      </ul>
      <button type="button" className="botao-detalhes" aria-expanded={aberto} aria-controls={idDetalhes} onClick={aoAlternar}>
        {aberto ? "Ocultar detalhes" : "Ver detalhes"}
        <span aria-hidden="true">{aberto ? "−" : "+"}</span>
      </button>
      <div id={idDetalhes} className="detalhes" hidden={!aberto}>
        <p>{projeto.detalhes}</p>
        <a href={projeto.link}>{projeto.textoLink}</a>
      </div>
    </article>
  );
}
