import * as React from 'react';
import { styled, createTheme, ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Stack from '@mui/system/Stack';
import Box from '@mui/material/Box';
import MyAppBar from './MyAppBar';


const Item = styled('div')(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
  borderColor: theme.palette.mode === 'dark' ? '#444d58' : '#ced7e0',
  padding: theme.spacing(1),
  textAlign: 'center',
}));

export default function Quiz(props) {

  const { muscleGroups, quizzes } = props;

  console.log("muscleGroup"+muscleGroups);
  console.log("quizzes"+quizzes);
  

  return (
    <Box sx={{ width: '100%' }}>
      <Stack 
        spacing={5}>
        <Item><MyAppBar title="Quiz"/></Item>
        <Item>

        <ul>
        {quizzes.map(quiz => {
          console.log(quiz);
          console.log(quiz.idmusclegroup);
          console.log(muscleGroups[0].idmusclegroup)
          // Trova il musclegroup corrispondente all'idmusclegroup del quiz
          const muscleGroup = muscleGroups.find(group => group.idmusclegroup == quiz.idmusclegroup);
          // Se non trovi il musclegroup corrispondente, salta questo quiz
          //if (!muscleGroup) return null;

          // Costruisci il titolo del quiz
          const quizTitle = `Quiz about ${muscleGroup.musclegroup}`;
          console.log(quizTitle);
          return (
            <li key={quiz.id}>
              {quizTitle}
            </li>
          );
        })}
      </ul>
      </Item>
      </Stack>
    </Box>
  );
}
