import React from "react";

export default function Rodape({ nome }) {
  return (
    <footer className="rodape">
      <div className="container barra">
        <p>{nome}</p>
        <a href="#inicio">Voltar ao início</a>
      </div>
    </footer>
  );
}
