import React from "react";

export default function ExperienciaProfissional({ experiencias }) {
  return (
    <section id="experiencia" className="secao-experiencia" aria-labelledby="titulo-experiencia">
      <h2 id="titulo-experiencia">Experiência profissional</h2>
      {experiencias.map(function (experiencia) {
        return (
          <div key={experiencia.empresa}>
            <h3>{experiencia.empresa}</h3>
            <ul className="lista-cargos">
              {experiencia.cargos.map(function (cargo) {
                return (
                  <li key={cargo.nome}>
                    <h4>{cargo.nome}</h4>
                    <p>{cargo.periodo}</p>
                    {cargo.vinculo && <p>{cargo.vinculo}</p>}
                    {cargo.ferramentas && <p>{cargo.ferramentas.join(" · ")}</p>}
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </section>
  );
}
