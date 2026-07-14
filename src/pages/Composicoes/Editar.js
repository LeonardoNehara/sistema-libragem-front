import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    Box,
    Button,
    Container,
    MenuItem,
    Paper,
    TextField,
    Typography
} from "@mui/material";

import {
    buscarComposicao,
    atualizarComposicao
} from "../../services/composicaoService";

import { listarEmpresas } from "../../services/empresaService";
import { listarVeiculos } from "../../services/veiculoService";

export default function EditarComposicao() {

    const navigate = useNavigate();
    const { id } = useParams();

    const [empresas, setEmpresas] = useState([]);
    const [veiculos, setVeiculos] = useState([]);

    const [form, setForm] = useState({
        empresa_id: "",
        cavalo_id: "",
        carreta_1_id: "",
        carreta_2_id: "",
        data_composicao: ""
    });

    useEffect(() => {
        carregarDados();
    }, []);

    async function carregarDados() {

        try {

            const [
                composicaoResponse,
                empresasResponse,
                veiculosResponse
            ] = await Promise.all([
                buscarComposicao(id),
                listarEmpresas(),
                listarVeiculos()
            ]);

            const composicao = composicaoResponse.data;

            setEmpresas(empresasResponse.data);
            setVeiculos(veiculosResponse.data);

            setForm({
                empresa_id: composicao.empresa_id || "",
                cavalo_id: composicao.cavalo_id || "",
                carreta_1_id: composicao.carreta_1_id || "",
                carreta_2_id: composicao.carreta_2_id || "",
                data_composicao: composicao.data_composicao || ""
            });

        } catch (error) {

            console.log(error);
            alert("Erro ao carregar composição.");

        }

    }

    function alterar(e) {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    }

    async function salvar(e) {

        e.preventDefault();

        try {

            await atualizarComposicao(id, form);

            alert("Composição atualizada com sucesso!");

            navigate("/composicoes");

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Erro ao atualizar composição."
            );

        }

    }

    const cavalos = veiculos.filter(
        v => v.tipo === "cavalo"
    );

    const carretas = veiculos.filter(
        v => v.tipo === "carreta"
    );

    return (

        <Container maxWidth="md" sx={{ mt: 5 }}>

            <Paper sx={{ p: 4 }}>

                <Typography
                    variant="h5"
                    gutterBottom
                >
                    Editar Composição
                </Typography>

                <Box
                    component="form"
                    onSubmit={salvar}
                >

                    <TextField
                        fullWidth
                        select
                        margin="normal"
                        label="Empresa"
                        name="empresa_id"
                        value={form.empresa_id}
                        onChange={alterar}
                    >
                        {empresas.map((empresa) => (
                            <MenuItem
                                key={empresa.id}
                                value={empresa.id}
                            >
                                {empresa.nome}
                            </MenuItem>
                        ))}
                    </TextField>

                    <TextField
                        fullWidth
                        select
                        margin="normal"
                        label="Cavalo"
                        name="cavalo_id"
                        value={form.cavalo_id}
                        onChange={alterar}
                    >
                        {cavalos.map((veiculo) => (
                            <MenuItem
                                key={veiculo.id}
                                value={veiculo.id}
                            >
                                {veiculo.placa}
                            </MenuItem>
                        ))}
                    </TextField>

                    <TextField
                        fullWidth
                        select
                        margin="normal"
                        label="Carreta 1"
                        name="carreta_1_id"
                        value={form.carreta_1_id}
                        onChange={alterar}
                    >
                        <MenuItem value="">
                            Nenhuma
                        </MenuItem>

                        {carretas.map((veiculo) => (
                            <MenuItem
                                key={veiculo.id}
                                value={veiculo.id}
                            >
                                {veiculo.placa}
                            </MenuItem>
                        ))}
                    </TextField>

                    <TextField
                        fullWidth
                        select
                        margin="normal"
                        label="Carreta 2"
                        name="carreta_2_id"
                        value={form.carreta_2_id}
                        onChange={alterar}
                    >
                        <MenuItem value="">
                            Nenhuma
                        </MenuItem>

                        {carretas.map((veiculo) => (
                            <MenuItem
                                key={veiculo.id}
                                value={veiculo.id}
                            >
                                {veiculo.placa}
                            </MenuItem>
                        ))}
                    </TextField>

                    <TextField
                        fullWidth
                        margin="normal"
                        type="date"
                        label="Data da Composição"
                        name="data_composicao"
                        value={form.data_composicao}
                        onChange={alterar}
                        InputLabelProps={{
                            shrink: true
                        }}
                    />

                    <Button
                        variant="contained"
                        type="submit"
                        sx={{ mt: 3 }}
                    >
                        Atualizar
                    </Button>

                </Box>

            </Paper>

        </Container>

    );

}