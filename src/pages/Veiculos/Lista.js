import {useEffect,useState} from "react";
import {listarVeiculos, excluirVeiculo} from "../../services/veiculoService";


import {
Container,
Table,
TableBody,
TableCell,
TableContainer,
TableHead,
TableRow,
Paper,
Button
} from "@mui/material";


export default function Lista(){


const [veiculos,setVeiculos]=useState([]);



useEffect(()=>{

    carregar();

},[]);



async function carregar(){

    const response = await listarVeiculos();

    setVeiculos(response.data);

}



async function excluir(id){

    await excluirVeiculo(id);

    carregar();

}



return (

<Container sx={{mt:5}}>


<h1>
Veículos
</h1>


<TableContainer component={Paper}>


<Table>


<TableHead>

<TableRow>

<TableCell>ID</TableCell>

<TableCell>Placa</TableCell>

<TableCell>Tipo</TableCell>

<TableCell>Empresa</TableCell>

<TableCell>Ações</TableCell>

</TableRow>

</TableHead>



<TableBody>


{
veiculos.map((veiculo)=>(


<TableRow key={veiculo.id}>


<TableCell>
{veiculo.id}
</TableCell>



<TableCell>
{veiculo.placa}
</TableCell>



<TableCell>
{veiculo.tipo}
</TableCell>



<TableCell>
{
veiculo.empresa?.nome
}
</TableCell>



<TableCell>


<Button
color="error"
onClick={()=>excluir(veiculo.id)}
>
Excluir
</Button>


</TableCell>


</TableRow>



))
}



</TableBody>


</Table>


</TableContainer>


</Container>


)

}