import React, { useState } from "react";
import CartaoProjeto from "./CartaoProjeto.jsx";

export default function Projetos({ projetos }) {
  const [projetoAberto, definirProjetoAberto] = useState(null);

  function alternarProjeto(id) {
    definirProjetoAberto(function (idAnterior) {
      return idAnterior === id ? null : id;
    });
  }

  return (
    <section id="projetos" className="secao-projetos" aria-labelledby="titulo-projetos">
      <h2 id="titulo-projetos">Projetos e estudos</h2>
      <div className="lista-projetos">
        {projetos.map(function (projeto) {
          return (
            <CartaoProjeto
              key={projeto.id}
              projeto={projeto}
              aberto={projetoAberto === projeto.id}
              aoAlternar={function () { alternarProjeto(projeto.id); }}
            />
          );
        })}
      </div>
    </section>
  );
}
