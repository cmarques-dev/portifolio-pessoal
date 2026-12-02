import React from "react";

export default function Cabecalho({ nome }) {
  return (
    <>
      <a className="atalho" href="#conteudo">Pular para o conteúdo</a>
      <header className="cabecalho">
        <div className="container barra">
          <a className="marca" href="#inicio">{nome}</a>
          <nav aria-label="Navegação principal">
            <a href="#sobre">Sobre mim</a>
            <a href="#habilidades">Habilidades</a>
            <a href="#experiencia">Experiência</a>
            <a href="#projetos">Projetos</a>
          </nav>
        </div>
      </header>
    </>
  );
}
