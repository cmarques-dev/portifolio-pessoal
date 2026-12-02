import React from "react";

export default function SobreMim({ sobre, objetivo }) {
  return (
    <section id="sobre" className="sobre" aria-labelledby="titulo-sobre">
      <h2 id="titulo-sobre">Sobre mim</h2>
      <p>{sobre}</p>
      <p>{objetivo}</p>
    </section>
  );
}
