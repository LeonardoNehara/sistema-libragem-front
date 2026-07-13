import { BrowserRouter, Routes, Route } from "react-router-dom";

import Empresas from "../pages/Empresas/Lista";
import Cadastro from "../pages/Empresas/Cadastro";
import Editar from "../pages/Empresas/Editar";
import ListaVeiculos from "../pages/Veiculos/Lista";
import CadastroVeiculo from "../pages/Veiculos/Cadastro";
import EditarVeiculo from "../pages/Veiculos/Editar";

export default function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>

                <Route path="/empresas" element={<Empresas />} />
                <Route path="/empresas/nova" element={<Cadastro/>} />
                <Route path="/empresas/editar/:id" element={<Editar/>} />

                <Route path="/veiculos" element={<ListaVeiculos />} />
                <Route path="/veiculos/cadastro" element={<CadastroVeiculo />} />
                <Route path="/veiculos/editar/:id" element={<EditarVeiculo />} />

            </Routes>
        </BrowserRouter>
    );
}