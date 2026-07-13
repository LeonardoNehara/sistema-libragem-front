import { BrowserRouter, Routes, Route } from "react-router-dom";

// import Dashboard from "../pages/Dashboard";
import Empresas from "../pages/Empresas/Lista";
import Cadastro from "../pages/Empresas/Cadastro";
import Editar from "../pages/Empresas/Editar";
// import CadastroEmpresa from "../pages/Empresas/Cadastro";
// import Veiculos from "../pages/Veiculos/Lista";

export default function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>

                {/* <Route path="/" element={<Dashboard />} /> */}

                <Route path="/empresas" element={<Empresas />} />

                <Route path="/empresas/nova" element={<Cadastro/>} />

                <Route path="/empresas/:id/editar" element={<Editar/>} />

                {/* <Route path="/empresas/nova" element={<CadastroEmpresa />} /> */}

                {/* <Route path="/veiculos" element={<Veiculos />} /> */}

            </Routes>
        </BrowserRouter>
    );
}