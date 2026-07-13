import { useEffect,useState } from "react";
import { buscarVeiculo, atualizarVeiculo } from "../../services/veiculoService";
import { useParams,useNavigate } from "react-router-dom";


export default function Editar(){


    const {id}=useParams();

    const navigate=useNavigate();


    const [form,setForm]=useState({});



    useEffect(()=>{

        carregar();

    },[]);



    async function carregar(){

        const response = await buscarVeiculo(id);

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


        await atualizarVeiculo(id,form);


        navigate("/veiculos");

    }



    return (

        <form onSubmit={salvar}>


            <h1>
                Editar Veículo
            </h1>


            <input
            name="empresa_id"
            value={form.empresa_id || ""}
            onChange={alterar}
            />


            <input
            name="placa"
            value={form.placa || ""}
            onChange={alterar}
            />


            <select
            name="tipo"
            value={form.tipo || ""}
            onChange={alterar}
            >

                <option value="cavalo">
                    Cavalo
                </option>


                <option value="carreta">
                    Carreta
                </option>


            </select>



            <input
            name="quantidade_eixos"
            value={form.quantidade_eixos || ""}
            onChange={alterar}
            />



            <input
            name="quantidade_pneus"
            value={form.quantidade_pneus || ""}
            onChange={alterar}
            />



            <button>
                Atualizar
            </button>


        </form>

    )

}