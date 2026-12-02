import React from "react";

export default function Apresentacao({ perfil }) {
  return (
    <section id="inicio" className="apresentacao" aria-labelledby="titulo-principal">
      <div>
        <h1 id="titulo-principal">{perfil.nome}</h1>
        <p className="area">{perfil.area}</p>
        <p className="introducao">{perfil.descricao}</p>
      </div>
      <figure className="retrato">
        <img src={perfil.foto} alt={perfil.descricaoFoto} width="640" height="640" fetchPriority="high" />
      </figure>
    </section>
  );
}
