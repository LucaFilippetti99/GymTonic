import { Container, Spinner, Button } from 'react-bootstrap';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { useEffect, useState } from "react";
import { styled, createTheme, ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Stack from '@mui/system/Stack';
import Box from '@mui/material/Box';
import { Typography, Paper, List, ListItem } from '@mui/material';
import MyAppBar from './MyAppBar';
import ReactPlayer from 'react-player'
import { IconButton } from '@mui/material';
import { ArrowBack } from '@mui/icons-material';


const Item = styled('div')(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
    borderColor: theme.palette.mode === 'dark' ? '#444d58' : '#ced7e0',
    padding: theme.spacing(1),
    textAlign: 'center',
    display: 'flex'
}));

export default function Exercise(props) {

    const { muscleGroups, exercises } = props;

    const navigate = useNavigate();
    const { id } = useParams();

    const exercise = exercises.find((ex) => ex.idex === parseInt(id, 10));
    const tips = exercise.tips.split('|');
    const toAvoid = exercise.toavoid.split('|');
    return (
        <>
            <Box sx={{ display: 'flex', justifyContent: 'flex-start' ,  height: '100px', marginTop: '30px'}}>
                <IconButton onClick={() => navigate('/exercises')}>
                    <ArrowBack />
                </IconButton>
            </Box>
            <Box sx={{
                width: '100%',
                height: '100vh', // Imposta l'altezza della pagina
                overflowY: 'auto', // Abilita la scrollbar verticale se necessario

            }}>
                <Stack
                    spacing={5}>
                    <Item><MyAppBar title="Exercise" /></Item>
                    <Item>
                        <Typography variant="h6" align="center">
                            {exercise.exname}
                        </Typography>
                    </Item>
                    <Item>

                        <ReactPlayer url={exercise.link_url} />

                    </Item>
                    <Item style={{ overflowY: 'auto', maxHeight: '60vh', marginBottom: '5px' }}>
                        <Paper elevation={3} style={{ padding: '20px', height: '100%' }}>
                            <Typography variant="h6" gutterBottom align="center">
                                TIPS
                            </Typography>
                            <List >
                                {tips.map((tip, index) => (
                                    <ListItem key={index}>
                                        <Typography>{tip}</Typography>
                                    </ListItem>
                                ))}
                            </List>
                        </Paper>
                    </Item>

                    <Item style={{ overflowY: 'auto', maxHeight: '60vh', marginBottom: '50px' }}>
                        <Paper elevation={3} style={{ padding: '20px', height: '100%' }}>
                            <Typography variant="h6" gutterBottom align="center">
                                TO AVOID
                            </Typography>
                            <List >
                                {toAvoid.map((toavoid, index) => (
                                    <ListItem key={index}>
                                        <Typography>{toavoid}</Typography>
                                    </ListItem>
                                ))}
                            </List>
                        </Paper>
                    </Item>
                </Stack>
            </Box>
        </>
    );
}