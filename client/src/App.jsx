import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { Container } from 'react-bootstrap';
import Homepage from './components/Homepage';

import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css'

function DefaultRoute() {
  return (
    <Container className='App'>
      <h1>Route errata</h1>
      <Link to='/'>Tornare alla Home Page</Link>
    </Container>
  );
}

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Homepage />} />
        <Route path='/exercises' element={<DefaultRoute />} />
        <Route path='/dailytraining' element={<DefaultRoute />} />
        <Route path='/quiz' element={<DefaultRoute />} />
        <Route path='*' element={<DefaultRoute />} />
      </Routes>
    </BrowserRouter>

  );
}

export default App

