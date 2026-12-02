import React from "react";
import Apresentacao from "./componentes/Apresentacao.jsx";
import Habilidades from "./componentes/Habilidades.jsx";
import Projetos from "./componentes/Projetos.jsx";
import { perfil, habilidades, projetos } from "./dados.js";

export default function App() {
  return (
    <>
      <a className="atalho" href="#conteudo">Pular para o conteúdo</a>
      <header className="cabecalho">
        <div className="container barra">
          <a className="marca" href="#inicio">{perfil.nome}<span>.</span></a>
          <nav aria-label="Navegação principal">
            <a href="#habilidades">Habilidades</a>
            <a href="#sobre">Sobre mim</a>
            <a href="#projetos">Projetos</a>
          </nav>
        </div>
      </header>
      <main id="conteudo" className="container">
        <Apresentacao perfil={perfil} />
        <Habilidades habilidades={habilidades} />
        <section id="sobre" className="sobre" aria-labelledby="titulo-sobre">
          <h2 id="titulo-sobre">Sobre mim</h2>
          <div>
            <p>{perfil.sobre}</p>
            <p>{perfil.objetivo}</p>
          </div>
        </section>
        <Projetos projetos={projetos} />
      </main>
      <footer className="rodape">
        <div className="container barra">
          <p>Portfólio acadêmico de {perfil.nome}</p>
          <a href="#inicio">Voltar ao início</a>
        </div>
      </footer>
    </>
  );
}
