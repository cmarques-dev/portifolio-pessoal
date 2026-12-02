import React from "react";

export default function Habilidades({ habilidades }) {
  return (
    <section id="habilidades" className="secao-habilidades" aria-labelledby="titulo-habilidades">
      <h2 id="titulo-habilidades">Habilidades</h2>
      <ul className="lista-habilidades">
        {habilidades.map(function (habilidade) {
          return (
            <li key={habilidade.nome}>
              {habilidade.icone ? (
                <img
                  className="icone-habilidade"
                  src={import.meta.env.BASE_URL + "icones/" + habilidade.icone}
                  alt=""
                  width="28"
                  height="28"
                />
              ) : habilidade.nome === "SQL" && (
                <span className="icone-banco" aria-hidden="true" />
              )}
              <div>
                <strong>{habilidade.nome}</strong>
                <span className="descricao-habilidade">{habilidade.descricao}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
