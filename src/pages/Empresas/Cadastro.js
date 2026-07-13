import { useState } from "react";
import { criarEmpresa } from "../../services/empresaService";
import { useNavigate } from "react-router-dom";


export default function Cadastro(){

    const navigate = useNavigate();


    const [form,setForm]=useState({

        nome:"",
        cnpj:"",
        telefone:"",
        email:""

    });


    function alterar(e){

        setForm({
            ...form,
            [e.target.name]:e.target.value
        });

    }


    async function salvar(e){

        e.preventDefault();


        await criarEmpresa(form);


        navigate("/empresas");

    }



    return(

        <form onSubmit={salvar}>


            <h1>
                Nova Empresa
            </h1>


            <input
            name="nome"
            placeholder="Nome"
            onChange={alterar}
            />


            <input
            name="cnpj"
            placeholder="CNPJ"
            onChange={alterar}
            />


            <input
            name="telefone"
            placeholder="Telefone"
            onChange={alterar}
            />


            <input
            name="email"
            placeholder="Email"
            onChange={alterar}
            />


            <button>
                Salvar
            </button>


        </form>

    )

}