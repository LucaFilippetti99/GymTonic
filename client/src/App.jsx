import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { Container } from 'react-bootstrap';
import Homepage from './components/Homepage';
import FixedBottomNavigation from './components/FixedBottomNavigation';
import { styled, createTheme, ThemeProvider } from '@mui/material/styles';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css'
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import Exercises from './components/Exercises';
import Quiz from './components/Quiz';
import DailyTraining from './components/DailyTraining';

function DefaultRoute() {
  return (
    <Container className='App'>
      <h1>Route errata</h1>
      <Link to='/'>Tornare alla Home Page</Link>
    </Container>
  );
}

const defaultTheme = createTheme();

function App() {

  return (
    <BrowserRouter>
    <ThemeProvider theme={defaultTheme}>
      <Box sx={{ display: 'flex' }}>
        <CssBaseline />
    <Routes>
      <Route path='/' element={<Homepage />} />
      <Route path='/exercises' element={<Exercises />} />
      <Route path='/dailytraining' element={<DailyTraining />} />
      <Route path='/quiz' element={< Quiz/>} />
      <Route path='*' element={<DefaultRoute />} />
    </Routes>
      </Box>
      <Box>
          <FixedBottomNavigation/>
      </Box>
    </ThemeProvider>
    </BrowserRouter>
  );
}

export default App

