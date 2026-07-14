import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    Box,
    Button,
    Container,
    MenuItem,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    TextField,
    Typography
} from "@mui/material";

import {
    buscarChecklist,
    atualizarChecklist
} from "../../services/checklistCalibragemService";

import {
    listarComposicoes
} from "../../services/composicaoService";


export default function EditarChecklistCalibragem(){

    const { id } = useParams();

    const navigate = useNavigate();


    const [composicoes,setComposicoes] = useState([]);


    const [form,setForm] = useState({

        composicao_id:"",
        data_coleta:"",
        tecnico_nome:"",
        observacoes:"",
        status:"",

        pneus:[]

    });



    useEffect(()=>{

        carregar();

    },[]);



    async function carregar(){

        try{


            const [
                checklistResponse,
                composicoesResponse
            ] = await Promise.all([

                buscarChecklist(id),

                listarComposicoes()

            ]);



            const checklist =
                checklistResponse.data;



            setComposicoes(
                composicoesResponse.data
            );



            setForm({

                composicao_id:
                    checklist.composicao_id,


                data_coleta:
                    checklist.data_coleta,


                tecnico_nome:
                    checklist.tecnico_nome || "",


                observacoes:
                    checklist.observacoes || "",


                status:
                    checklist.status,


                pneus:

                    checklist.pneus.map(p=>({

                        veiculo_id:
                            p.veiculo_id,

                        posicao:
                            p.posicao,

                        libragem:
                            p.libragem,

                        status:
                            p.status

                    }))

            });



        }catch(error){

            console.log(error);

            alert(
                "Erro ao carregar checklist"
            );

        }

    }




    function alterar(e){

        setForm({

            ...form,

            [e.target.name]:
                e.target.value

        });

    }





    function adicionarPneu(){


        setForm({

            ...form,


            pneus:[

                ...form.pneus,


                {

                    veiculo_id:"",

                    posicao:"",

                    libragem:"",

                    status:"calibrado"

                }

            ]

        });


    }





    function alterarPneu(index,campo,valor){


        const pneus =
            [...form.pneus];


        pneus[index][campo] =
            valor;



        setForm({

            ...form,

            pneus

        });


    }






    function removerPneu(index){


        const pneus =
            form.pneus.filter(
                (_,i)=>i!==index
            );


        setForm({

            ...form,

            pneus

        });


    }







    async function salvar(e){


        e.preventDefault();



        try{


            await atualizarChecklist(
                id,
                form
            );


            alert(
                "Checklist atualizado com sucesso!"
            );



            navigate(
                "/checklists-calibragem"
            );



        }catch(error){


            console.log(error);



            alert(
                error.response?.data?.message ||
                "Erro ao atualizar checklist"
            );


        }


    }






    const composicaoSelecionada = 
        composicoes.find(
            item =>
                item.id == form.composicao_id
        );




    const veiculos =
        composicaoSelecionada
        ?
        [

            composicaoSelecionada.cavalo,

            composicaoSelecionada.carreta1,

            composicaoSelecionada.carreta2

        ].filter(Boolean)

        :

        [];






    return (

        <Container maxWidth="lg" sx={{mt:5}}>


            <Paper sx={{p:4}}>


                <Typography variant="h5">

                    Editar Checklist Calibragem

                </Typography>




                <Box
                    component="form"
                    onSubmit={salvar}
                >




                    <TextField

                        fullWidth

                        select

                        margin="normal"

                        label="Composição"

                        name="composicao_id"

                        value={form.composicao_id}

                        onChange={alterar}

                    >


                    {
                        composicoes.map(item=>(

                            <MenuItem

                                key={item.id}

                                value={item.id}

                            >

                                {item.empresa?.nome}
                                -
                                {item.cavalo?.placa}

                            </MenuItem>

                        ))
                    }


                    </TextField>






                    <TextField

                        fullWidth

                        type="date"

                        margin="normal"

                        label="Data coleta"

                        name="data_coleta"

                        value={form.data_coleta}

                        onChange={alterar}

                        InputLabelProps={{
                            shrink:true
                        }}

                    />





                    <TextField

                        fullWidth

                        margin="normal"

                        label="Técnico"

                        name="tecnico_nome"

                        value={form.tecnico_nome}

                        onChange={alterar}

                    />





                    <TextField

                        fullWidth

                        multiline

                        rows={3}

                        margin="normal"

                        label="Observações"

                        name="observacoes"

                        value={form.observacoes}

                        onChange={alterar}

                    />






                    <TextField

                        fullWidth

                        select

                        margin="normal"

                        label="Status"

                        name="status"

                        value={form.status}

                        onChange={alterar}

                    >

                        <MenuItem value="rascunho">

                            Rascunho

                        </MenuItem>


                        <MenuItem value="finalizado">

                            Finalizado

                        </MenuItem>


                    </TextField>







                    <Button

                        variant="outlined"

                        sx={{mt:3,mb:2}}

                        onClick={adicionarPneu}

                    >

                        Adicionar Pneu

                    </Button>






                    <Table>


                        <TableHead>

                            <TableRow>


                                <TableCell>
                                    Veículo
                                </TableCell>


                                <TableCell>
                                    Posição
                                </TableCell>


                                <TableCell>
                                    Libragem
                                </TableCell>


                                <TableCell>
                                    Status
                                </TableCell>


                                <TableCell>
                                    Ação
                                </TableCell>


                            </TableRow>


                        </TableHead>





                        <TableBody>


                        {

                        form.pneus.map((pneu,index)=>(


                            <TableRow key={index}>


                                <TableCell>


                                <TextField

                                    select

                                    value={
                                        pneu.veiculo_id
                                    }

                                    onChange={(e)=>

                                        alterarPneu(

                                            index,

                                            "veiculo_id",

                                            e.target.value

                                        )

                                    }

                                >


                                {

                                veiculos.map(v=>(


                                    <MenuItem

                                        key={v.id}

                                        value={v.id}

                                    >

                                        {v.placa}

                                    </MenuItem>


                                ))

                                }


                                </TextField>



                                </TableCell>





                                <TableCell>


                                <TextField

                                    value={
                                        pneu.posicao
                                    }

                                    onChange={(e)=>

                                        alterarPneu(

                                            index,

                                            "posicao",

                                            e.target.value

                                        )

                                    }

                                />


                                </TableCell>






                                <TableCell>


                                <TextField

                                    value={
                                        pneu.libragem
                                    }

                                    onChange={(e)=>

                                        alterarPneu(

                                            index,

                                            "libragem",

                                            e.target.value

                                        )

                                    }

                                />


                                </TableCell>







                                <TableCell>


                                <TextField

                                    select

                                    value={
                                        pneu.status
                                    }

                                    onChange={(e)=>

                                        alterarPneu(

                                            index,

                                            "status",

                                            e.target.value

                                        )

                                    }

                                >

                                    <MenuItem value="calibrado">
                                        Calibrado
                                    </MenuItem>

                                    <MenuItem value="baixo">
                                        Baixo
                                    </MenuItem>

                                    <MenuItem value="alto">
                                        Alto
                                    </MenuItem>

                                    <MenuItem value="critico">
                                        Crítico
                                    </MenuItem>


                                </TextField>


                                </TableCell>






                                <TableCell>


                                    <Button

                                        color="error"

                                        onClick={()=>
                                            removerPneu(index)
                                        }

                                    >

                                        Remover

                                    </Button>


                                </TableCell>



                            </TableRow>


                        ))

                        }


                        </TableBody>


                    </Table>







                    <Button

                        variant="contained"

                        type="submit"

                        sx={{mt:4}}

                    >

                        Atualizar Checklist

                    </Button>




                </Box>


            </Paper>


        </Container>

    );

}