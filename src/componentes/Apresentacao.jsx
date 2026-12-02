import React from "react";

export default function Apresentacao({ perfil }) {
  return (
    <section id="inicio" className="apresentacao" aria-labelledby="titulo-principal">
      <div className="apresentacao-texto">
        <p className="rotulo">{perfil.area}</p>
        <h1 id="titulo-principal">Olá, eu sou<br /><span>{perfil.nome}.</span></h1>
        <p className="introducao">{perfil.descricao}</p>
        <a className="botao-principal" href="#projetos">Conheça meus projetos</a>
      </div>
      <figure className="retrato">
        <img src={perfil.foto} alt={perfil.descricaoFoto} width="640" height="640" fetchPriority="high" />
      </figure>
    </section>
  );
}
