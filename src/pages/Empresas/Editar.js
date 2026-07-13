import { useEffect,useState } from "react";
import { buscarEmpresa, atualizarEmpresa } from "../../services/empresaService";
import { useParams,useNavigate } from "react-router-dom";


export default function Editar(){

    const {id}=useParams();

    const navigate=useNavigate();


    const [form,setForm]=useState({});


    useEffect(()=>{

        carregar();

    },[]);


    async function carregar(){

        const response=await buscarEmpresa(id);

        setForm(response.data);

    }



    function alterar(e){

        setForm({
            ...form,
            [e.target.name]:e.target.value
        });

    }



    async function salvar(e){

        e.preventDefault();


        await atualizarEmpresa(id,form);


        navigate("/empresas");

    }


    return(

        <form onSubmit={salvar}>

            <h1>
                Editar Empresa
            </h1>


            <input
            name="nome"
            value={form.nome || ""}
            onChange={alterar}
            />


            <input
            name="cnpj"
            value={form.cnpj || ""}
            onChange={alterar}
            />


            <input
            name="telefone"
            value={form.telefone || ""}
            onChange={alterar}
            />


            <input
            name="email"
            value={form.email || ""}
            onChange={alterar}
            />


            <button>
                Atualizar
            </button>


        </form>

    )

}