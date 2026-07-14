import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    Box,
    Button,
    Container,
    IconButton,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography
} from "@mui/material";

import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import {
    listarChecklists,
    excluirChecklist
} from "../../services/checklistCalibragemService";


export default function ListaChecklistCalibragem(){


    const [checklists,setChecklists] = useState([]);



    useEffect(()=>{

        carregar();

    },[]);




    async function carregar(){

        try{


            const response =
                await listarChecklists();


            setChecklists(
                response.data
            );



        }catch(error){

            console.log(error);

            alert(
                "Erro ao carregar checklists"
            );

        }

    }





    async function excluir(id){


        const confirmar =
            window.confirm(
                "Deseja realmente excluir este checklist?"
            );



        if(!confirmar)
            return;



        try{


            await excluirChecklist(id);



            alert(
                "Checklist excluído com sucesso!"
            );



            carregar();



        }catch(error){


            console.log(error);


            alert(
                "Erro ao excluir checklist"
            );


        }


    }






    function formatarData(data){


        if(!data)
            return "-";


        const partes =
            data.split("-");


        return `${partes[2]}/${partes[1]}/${partes[0]}`;

    }






    return (

        <Container maxWidth="xl" sx={{mt:5}}>


            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 3
                }}
            >

                <Typography variant="h4">

                    Checklist Calibragem

                </Typography>



                <Button

                    component={Link}

                    to="/checklists-calibragem/cadastro"

                    variant="contained"

                >

                    Novo Checklist

                </Button>



            </Box>






            <Paper>


                <TableContainer>


                    <Table>



                        <TableHead>


                            <TableRow>


                                <TableCell>
                                    Empresa
                                </TableCell>


                                <TableCell>
                                    Cavalo
                                </TableCell>


                                <TableCell>
                                    Carreta 1
                                </TableCell>


                                <TableCell>
                                    Carreta 2
                                </TableCell>


                                <TableCell>
                                    Técnico
                                </TableCell>


                                <TableCell>
                                    Data
                                </TableCell>


                                <TableCell>
                                    Status
                                </TableCell>


                                <TableCell>
                                    Pneus
                                </TableCell>


                                <TableCell align="center">
                                    Ações
                                </TableCell>


                            </TableRow>


                        </TableHead>






                        <TableBody>


                        {

                        checklists.length === 0 ? (


                            <TableRow>


                                <TableCell

                                    colSpan={9}

                                    align="center"

                                >

                                    Nenhum checklist encontrado.


                                </TableCell>


                            </TableRow>



                        ) : (


                            checklists.map(item=>(


                                <TableRow

                                    key={item.id}

                                >



                                    <TableCell>


                                        {
                                            item.composicao
                                            ?.empresa
                                            ?.nome
                                        }


                                    </TableCell>





                                    <TableCell>


                                        {
                                            item.composicao
                                            ?.cavalo
                                            ?.placa
                                        }


                                    </TableCell>






                                    <TableCell>


                                        {
                                            item.composicao
                                            ?.carreta1
                                            ?.placa || "-"
                                        }


                                    </TableCell>






                                    <TableCell>


                                        {
                                            item.composicao
                                            ?.carreta2
                                            ?.placa || "-"
                                        }


                                    </TableCell>







                                    <TableCell>


                                        {
                                            item.tecnico_nome || "-"
                                        }


                                    </TableCell>








                                    <TableCell>


                                        {
                                            formatarData(
                                                item.data_coleta
                                            )
                                        }


                                    </TableCell>







                                    <TableCell>


                                        {
                                            item.status
                                        }


                                    </TableCell>







                                    <TableCell>


                                        {
                                            item.pneus?.length || 0
                                        }

                                    </TableCell>








                                    <TableCell align="center">


                                        <IconButton


                                            color="primary"


                                            component={Link}


                                            to={
                                                `/checklists-calibragem/editar/${item.id}`
                                            }


                                        >

                                            <EditIcon />


                                        </IconButton>






                                        <IconButton


                                            color="error"


                                            onClick={()=>
                                                excluir(item.id)
                                            }


                                        >

                                            <DeleteIcon />


                                        </IconButton>





                                    </TableCell>




                                </TableRow>



                            ))


                        )


                        }


                        </TableBody>




                    </Table>


                </TableContainer>


            </Paper>



        </Container>

    );


}