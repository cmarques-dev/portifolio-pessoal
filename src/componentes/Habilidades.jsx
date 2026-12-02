import React from "react";

export default function Habilidades({ habilidades }) {
  return (
    <section id="habilidades" className="secao-habilidades" aria-labelledby="titulo-habilidades">
      <h2 id="titulo-habilidades">Habilidades</h2>
      <ul className="lista-habilidades">
        {habilidades.map(function (habilidade) {
          return (
            <li key={habilidade.nome}>
              <strong>{habilidade.nome}</strong>
              <span>{habilidade.descricao}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
