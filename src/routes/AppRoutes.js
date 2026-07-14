import { BrowserRouter, Routes, Route } from "react-router-dom";

import Empresas from "../pages/Empresas/Lista";
import Cadastro from "../pages/Empresas/Cadastro";
import Editar from "../pages/Empresas/Editar";

import ListaVeiculos from "../pages/Veiculos/Lista";
import CadastroVeiculo from "../pages/Veiculos/Cadastro";
import EditarVeiculo from "../pages/Veiculos/Editar";

import ListaComposicoes from "../pages/Composicoes/Lista";
import CadastroComposicao from "../pages/Composicoes/Cadastro";
import EditarComposicao from "../pages/Composicoes/Editar";

import ListaChecklistCalibragem from "../pages/ChecklistCalibragem/Lista";
import CadastroChecklistCalibragem from "../pages/ChecklistCalibragem/Cadastro";
import EditarChecklistCalibragem from "../pages/ChecklistCalibragem/Editar";

export default function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Empresas */}
                <Route path="/empresas" element={<Empresas />} />
                <Route path="/empresas/nova" element={<Cadastro />} />
                <Route path="/empresas/editar/:id" element={<Editar />} />

                {/* Veículos */}
                <Route path="/veiculos" element={<ListaVeiculos />} />
                <Route path="/veiculos/cadastro" element={<CadastroVeiculo />} />
                <Route path="/veiculos/editar/:id" element={<EditarVeiculo />} />

                {/* Composições */}
                <Route path="/composicoes" element={<ListaComposicoes />} />
                <Route path="/composicoes/cadastro" element={<CadastroComposicao />} />
                <Route path="/composicoes/editar/:id" element={<EditarComposicao />} />

                {/* Checklist Calibragem */}
                <Route path="/checklists-calibragem" element={<ListaChecklistCalibragem />} />
                <Route path="/checklists-calibragem/cadastro" element={<CadastroChecklistCalibragem />} />
                <Route path="/checklists-calibragem/editar/:id" element={<EditarChecklistCalibragem />} />

            </Routes>
        </BrowserRouter>
    );
}