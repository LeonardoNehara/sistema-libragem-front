import api from "../api/axios";

export const listarChecklists = () =>
    api.get("/checklists-calibragem");

export const buscarChecklist = (id) =>
    api.get(`/checklists-calibragem/${id}`);

export const criarChecklist = (dados) =>
    api.post("/checklists-calibragem", dados);

export const atualizarChecklist = (id, dados) =>
    api.put(`/checklists-calibragem/${id}`, dados);

export const excluirChecklist = (id) =>
    api.delete(`/checklists-calibragem/${id}`);