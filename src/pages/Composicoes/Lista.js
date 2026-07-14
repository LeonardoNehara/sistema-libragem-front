import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    listarComposicoes,
    excluirComposicao
} from "../../services/composicaoService";

import {
    Box,
    Button,
    Container,
    IconButton,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

export default function ListaComposicoes() {

    const [composicoes, setComposicoes] = useState([]);

    useEffect(() => {
        carregarComposicoes();
    }, []);

    async function carregarComposicoes() {

        try {

            const response = await listarComposicoes();

            setComposicoes(response.data);

        } catch (error) {

            console.log(error);

            alert("Erro ao carregar composições.");

        }

    }

    async function excluir(id) {

        const confirmar = window.confirm(
            "Deseja realmente excluir esta composição?"
        );

        if (!confirmar) return;

        try {

            await excluirComposicao(id);

            alert("Composição excluída com sucesso!");

            carregarComposicoes();

        } catch (error) {

            console.log(error);

            alert("Erro ao excluir composição.");

        }

    }

    return (

        <Container maxWidth="xl" sx={{ mt: 5 }}>

            <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mb={3}
            >

                <Typography variant="h4">

                    Composições

                </Typography>

                <Button
                    component={Link}
                    to="/composicoes/cadastro"
                    variant="contained"
                >

                    Nova Composição

                </Button>

            </Box>

            <Paper>

                <TableContainer>

                    <Table>

                        <TableHead>

                            <TableRow>

                                <TableCell>
                                    Empresa
                                </TableCell>

                                <TableCell>
                                    Cavalo
                                </TableCell>

                                <TableCell>
                                    Carreta 1
                                </TableCell>

                                <TableCell>
                                    Carreta 2
                                </TableCell>

                                <TableCell>
                                    Data
                                </TableCell>

                                <TableCell align="center">
                                    Ações
                                </TableCell>

                            </TableRow>

                        </TableHead>

                        <TableBody>

                            {composicoes.length === 0 ? (

                                <TableRow>

                                    <TableCell
                                        colSpan={6}
                                        align="center"
                                    >

                                        Nenhuma composição encontrada.

                                    </TableCell>

                                </TableRow>

                            ) : (

                                composicoes.map((item) => (

                                    <TableRow key={item.id}>

                                        <TableCell>

                                            {item.empresa?.nome}

                                        </TableCell>

                                        <TableCell>

                                            {item.cavalo?.placa}

                                        </TableCell>

                                        <TableCell>

                                            {item.carreta1?.placa || "-"}

                                        </TableCell>

                                        <TableCell>

                                            {item.carreta2?.placa || "-"}

                                        </TableCell>

                                        <TableCell>

                                            {item.data_composicao}

                                        </TableCell>

                                        <TableCell align="center">

                                            <IconButton
                                                color="primary"
                                                component={Link}
                                                to={`/composicoes/editar/${item.id}`}
                                            >

                                                <EditIcon />

                                            </IconButton>

                                            <IconButton
                                                color="error"
                                                onClick={() => excluir(item.id)}
                                            >

                                                <DeleteIcon />

                                            </IconButton>

                                        </TableCell>

                                    </TableRow>

                                ))

                            )}

                        </TableBody>

                    </Table>

                </TableContainer>

            </Paper>

        </Container>

    );

}