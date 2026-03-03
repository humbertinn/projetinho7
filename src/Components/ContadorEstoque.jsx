import React from "react";
import Swal from "sweetalert2";

import { Button, Typography, Container } from "@mui/material";

function ContadorEstoque() {
  // Criando o estado
  const [quantidade, setQuantidade] = React.useState(0);

  // Função convencional para aumentar
  function adicionarItem() {
    setQuantidade(quantidade + 1);
  }

  // Função convencional para diminuir com logica if/else
  function removerItem() {
    if (quantidade > 0) {
      setQuantidade(quantidade - 1);
    } else {
      Swal.fire({
        title: "Sobrou Nada!",
        text: "Pro Betinha",
        imageUrl:
          "https://preview.redd.it/oh-meu-deus-n%C3%A3o-sobrou-nada-v0-dtnpf9ugt6pf1.jpeg?width=490&format=pjpg&auto=webp&s=3d290e6bce4c8d8377b01b0066d707862b12eeb8",
        imageWidth: 400,
        imageHeight: 200,
        imageAlt: "Custom image",
      });
    }
  }

  return (
    <Container>
      <Typography variant="h4">Itens no Carrinho: {quantidade}</Typography>
      <Button variant="contained" onClick={adicionarItem} sx={{ mr: 2 }}>
        {" "}
        +{" "}
      </Button>
      <Button variant="outlined" color="error" onClick={removerItem}>
        {" "}
        -{" "}
      </Button>
    </Container>
  );
}

export default ContadorEstoque;
