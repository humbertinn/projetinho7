import React from "react";

function ExemploEffect() {
  const [status, setStatus] = React.useState("Carregando...");

  React.useEffect(function () {
    setTimeout(function () {
      setStatus("Sistema Pronto!");
    }, 5000);
  }, []);

  return (
    <div>
      <h1>Status do Sistema: {status}</h1>
      <p>O vigia (useEffect) mudou o texto sozinho após 5 segundos</p>
    </div>
  );
}

export default ExemploEffect;
