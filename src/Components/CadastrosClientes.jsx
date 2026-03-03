import React from "react";
import Swal from "sweetalert2";
import {
  Container,
  Typography,
  TextField,
  Stack,
  Button,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Divider,
  List,
  ListItem,
  ListItemText,
  Paper,
  Grid,
} from "@mui/material";

// IMPORTS CORRETOS
import { estadosDisponiveis } from "/src/assets/Dados/dadosClientes.js";
import { clientesIniciais } from "/src/assets/Dados/dataClientes.js";

function CadastrodeClientes() {
  // STATES
  const [nome, setNome] = React.useState("");
  const [estado, setEstado] = React.useState("");
  const [listaClientes, setListaClientes] = React.useState(clientesIniciais);

  // FUNÇÕES
  function mudarNome(event) {
    setNome(event.target.value);
  }

  function mudarEstado(event) {
    setEstado(event.target.value);
  }

  function adicionarCliente() {
    const novoCliente = {
      id: Math.random(),
      nome: nome,
      estado: estado,
    };

    setListaClientes([...listaClientes, novoCliente]);

    setNome("");
    setEstado("");
  }

  return (
    <Container maxWidth="md" sx={{ mt: 5 }}>
      <Grid container spacing={4}>
        <Grid item xs={12} md={5}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Cadastrar Novo Cliente
            </Typography>

            <Stack spacing={2}>
              <TextField
                label="Nome do Cliente"
                value={nome}
                onChange={mudarNome}
                fullWidth
              />
              <FormControl fullWidth>
                <InputLabel>Estado</InputLabel>
                <Select value={estado} onChange={mudarEstado} label="Estado">
                  {estadosDisponiveis.map((est) => (
                    <MenuItem key={est.id} value={est.nome}>
                      {est.nome}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <Button
                variant="contained"
                onClick={() =>
                  Swal.fire({
                    title: "Cliente adicionado!",
                    text: "Cadastro realizado com sucesso.",
                    icon: "success",
                    confirmButtonText: "OK",
                  })
                }
                disabled={nome === "" || estado === ""}
              >
                Adicionar Cliente Cadastrar
              </Button>
            </Stack>
          </Paper>
        </Grid>

        {/* LISTA */}
        <Grid item xs={12} md={7}>
          <Typography variant="h6" gutterBottom>
            Clientes Cadastrados
          </Typography>

          <Paper sx={{ maxHeight: 400, overflow: "auto" }}>
            <List>
              {listaClientes.map((cliente) => (
                <React.Fragment key={cliente.id}>
                  <ListItem>
                    <ListItemText
                      primary={cliente.nome}
                      secondary={"Estado: " + cliente.estado}
                    />
                  </ListItem>
                  <Divider />
                </React.Fragment>
              ))}
            </List>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
}

export default CadastrodeClientes;
