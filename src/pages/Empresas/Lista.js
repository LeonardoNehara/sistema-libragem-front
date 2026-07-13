import { useEffect, useState } from "react";
import { listarEmpresas } from "../../services/empresaService";

import {
    Container,
    Paper,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip,
    CircularProgress,
    Alert
} from "@mui/material";

export default function ListaEmpresas() {

    const [empresas, setEmpresas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [erro, setErro] = useState("");

    useEffect(() => {
        carregar();
    }, []);

    async function carregar() {
        try {
            const response = await listarEmpresas();
            setEmpresas(response.data);
        } catch (error) {
            setErro("Erro ao carregar empresas.");
        } finally {
            setLoading(false);
        }
    }

    if (loading) {
        return (
            <Container sx={{ mt: 5, textAlign: "center" }}>
                <CircularProgress />
            </Container>
        );
    }

    return (
        <Container maxWidth="lg" sx={{ mt: 5 }}>

            <Typography
                variant="h4"
                fontWeight="bold"
                mb={3}
            >
                Empresas
            </Typography>

            {erro && <Alert severity="error">{erro}</Alert>}

            <TableContainer component={Paper} elevation={5}>

                <Table>

                    <TableHead>

                        <TableRow sx={{ backgroundColor: "#1976d2" }}>

                            <TableCell sx={{ color: "#fff" }}>ID</TableCell>

                            <TableCell sx={{ color: "#fff" }}>Empresa</TableCell>

                            <TableCell sx={{ color: "#fff" }}>Status</TableCell>

                        </TableRow>

                    </TableHead>

                    <TableBody>

                        {empresas.map((empresa) => (

                            <TableRow
                                key={empresa.id}
                                hover
                            >

                                <TableCell>{empresa.id}</TableCell>

                                <TableCell>
                                    {empresa.nome}
                                </TableCell>

                                <TableCell>

                                    <Chip
                                        label="Ativa"
                                        color="success"
                                        size="small"
                                    />

                                </TableCell>

                            </TableRow>

                        ))}

                    </TableBody>

                </Table>

            </TableContainer>

        </Container>
    );
}