import * as React from 'react';
import { styled, createTheme, ThemeProvider } from '@mui/material/styles';
import Stack from '@mui/system/Stack';
import Box from '@mui/material/Box';
import MyAppBar from './MyAppBar';
import DailyTrainingList from './DailyTrainingList';


const Item = styled('div')(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
  borderColor: theme.palette.mode === 'dark' ? '#444d58' : '#ced7e0',
  padding: theme.spacing(1),
  textAlign: 'center',
}));

export default function DailyTraining() {

  return (
    <Box sx={{ width: '100%' }}>
    <Stack 
        spacing={10}>
      <Item><MyAppBar title="Daily training" /></Item>
      <Item sx={{ overflowY: "scroll", maxHeight: "600px" }}
        container>  <DailyTrainingList /></Item>
    </Stack>
  </Box>
  );
}
