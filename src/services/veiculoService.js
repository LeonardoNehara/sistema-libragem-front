import api from "../api/axios";

export const listarVeiculos = () =>
    api.get("/veiculos");

export const buscarVeiculo = (id) =>
    api.get(`/veiculos/${id}`);

export const criarVeiculo = (dados) =>
    api.post("/veiculos", dados);

export const atualizarVeiculo = (id, dados) =>
    api.put(`/veiculos/${id}`, dados);

export const excluirVeiculo = (id) =>
    api.delete(`/veiculos/${id}`);