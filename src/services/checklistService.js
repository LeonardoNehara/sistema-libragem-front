import api from "../api/axios";

export const listarChecklists = () =>
    api.get("/checklists");

export const buscarChecklist = (id) =>
    api.get(`/checklists/${id}`);

export const criarChecklist = (dados) =>
    api.post("/checklists", dados);

export const atualizarChecklist = (id, dados) =>
    api.put(`/checklists/${id}`, dados);

export const excluirChecklist = (id) =>
    api.delete(`/checklists/${id}`);