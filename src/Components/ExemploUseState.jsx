import React from "react";

function ExemploUseState() {
  const [numero, setNumero] = React.useState(10);

  function aumentar() {
    setNumero(numero + 1);
  }

  return (
    <div>
      <h1>Contagem: {numero}</h1>
      <button onClick={aumentar}>Aumentar Número</button>
    </div>
  );
}

export default ExemploUseState;
