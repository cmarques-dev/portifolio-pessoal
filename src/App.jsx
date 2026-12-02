import React from "react";
import Apresentacao from "./componentes/Apresentacao.jsx";
import Cabecalho from "./componentes/Cabecalho.jsx";
import ExperienciaProfissional from "./componentes/ExperienciaProfissional.jsx";
import Habilidades from "./componentes/Habilidades.jsx";
import Projetos from "./componentes/Projetos.jsx";
import Rodape from "./componentes/Rodape.jsx";
import SobreMim from "./componentes/SobreMim.jsx";
import { perfil, habilidades, experienciasProfissionais, projetos } from "./dados.js";

export default function App() {
  return (
    <>
      <Cabecalho nome={perfil.nome} />
      <main id="conteudo" className="container">
        <Apresentacao perfil={perfil} />
        <SobreMim sobre={perfil.sobre} objetivo={perfil.objetivo} />
        <Habilidades habilidades={habilidades} />
        <ExperienciaProfissional experiencias={experienciasProfissionais} />
        <Projetos projetos={projetos} />
      </main>
      <Rodape nome={perfil.nome} />
    </>
  );
}
