import api from "../api/axios";

export const listarEmpresas = () =>
    api.get("/empresas");

export const buscarEmpresa = (id) =>
    api.get(`/empresas/${id}`);

export const criarEmpresa = (dados) =>
    api.post("/empresas", dados);

export const atualizarEmpresa = (id, dados) =>
    api.put(`/empresas/${id}`, dados);

export const excluirEmpresa = (id) =>
    api.delete(`/empresas/${id}`);