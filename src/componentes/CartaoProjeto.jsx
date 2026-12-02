import React from "react";

export default function CartaoProjeto({ projeto, aberto, aoAlternar }) {
  const idDetalhes = "detalhes-" + projeto.id;
  const idTitulo = "titulo-" + projeto.id;

  function alternarDetalhes() {
    aoAlternar(projeto.id);
  }

  return (
    <article className="cartao">
      <div className="linha-projeto">
        <div>
          <h3 id={idTitulo}>{projeto.titulo}</h3>
          <p className="resumo">{projeto.resumo}</p>
        </div>
        <button
          type="button"
          className="botao-detalhes"
          aria-expanded={aberto}
          aria-controls={idDetalhes}
          aria-describedby={idTitulo}
          onClick={alternarDetalhes}
        >
          {aberto ? "Ocultar detalhes" : "Ver detalhes"}
          <span aria-hidden="true">{aberto ? "−" : "+"}</span>
        </button>
      </div>
      <div id={idDetalhes} className="detalhes" hidden={!aberto}>
        <p>{projeto.detalhes}</p>
        <p className="informacoes-projeto">{projeto.tipo} · {projeto.tecnologias.join(", ")}</p>
        {projeto.link && <a href={projeto.link}>{projeto.textoLink}</a>}
      </div>
    </article>
  );
}
