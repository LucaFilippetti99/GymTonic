import * as React from 'react';
import { styled, createTheme, ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import ThreeFiber from './ThreeFiber';


const defaultTheme = createTheme();

export default function Homepage() {

  return (
    <ThemeProvider theme={defaultTheme}>
      <Box sx={{ display: 'flex' }}>
        <CssBaseline />
        <Box
          component="main"
        >
          <ThreeFiber />
        </Box>
      </Box>
    </ThemeProvider>
  );
}
