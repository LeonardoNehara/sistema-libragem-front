import { useState } from "react";
import { criarVeiculo } from "../../services/veiculoService";
import { useNavigate } from "react-router-dom";


export default function Cadastro(){

    const navigate = useNavigate();


    const [form,setForm] = useState({

        empresa_id:"",
        placa:"",
        tipo:"",
        quantidade_eixos:"",
        quantidade_pneus:""

    });



    function alterar(e){

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

    }



    async function salvar(e){

        e.preventDefault();


        await criarVeiculo(form);


        navigate("/veiculos");

    }



    return (

        <form onSubmit={salvar}>


            <h1>
                Novo Veículo
            </h1>


            <input
            name="empresa_id"
            placeholder="ID Empresa"
            onChange={alterar}
            />


            <input
            name="placa"
            placeholder="Placa"
            onChange={alterar}
            />


            <select
            name="tipo"
            onChange={alterar}
            >

                <option value="">
                    Tipo
                </option>

                <option value="cavalo">
                    Cavalo
                </option>

                <option value="carreta">
                    Carreta
                </option>

            </select>



            <input
            name="quantidade_eixos"
            placeholder="Quantidade Eixos"
            onChange={alterar}
            />



            <input
            name="quantidade_pneus"
            placeholder="Quantidade Pneus"
            onChange={alterar}
            />



            <button>
                Salvar
            </button>


        </form>

    )

}