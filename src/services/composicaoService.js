import api from "../api/axios";

export const listarComposicoes = () =>
    api.get("/composicoes");

export const buscarComposicao = (id) =>
    api.get(`/composicoes/${id}`);

export const criarComposicao = (dados) =>
    api.post("/composicoes", dados);

export const atualizarComposicao = (id, dados) =>
    api.put(`/composicoes/${id}`, dados);

export const excluirComposicao = (id) =>
    api.delete(`/composicoes/${id}`);