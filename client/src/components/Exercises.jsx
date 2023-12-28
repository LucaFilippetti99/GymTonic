import * as React from 'react';
import { styled, createTheme, ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import MyAppBar from './MyAppBar';


export default function Exercises() {

  return (
        <Box
        >
            <MyAppBar title="Exercises"/>
        </Box>
  );
}
