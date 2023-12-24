import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { Container } from 'react-bootstrap';
import { useEffect, useState, useRef } from 'react';

import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import API from './API';
import './App.css'
import { HomePage } from './HomePage';

import ThreeScene from './ThreeScenePage';
import ThreeFiber from './ThreeFiber'

function DefaultRoute() {
  return (
    <Container className='App'>
      <h1>Route errata</h1>
      <Link to='/'>Tornare alla Home Page</Link>
    </Container>
  );
}

function App() {

  //ref al container principale in cui inserire la scena 3D
  const container = useRef(null);

  //info sull'user loggato da mostrare nell'header, all'inizio è undefined perchè nessuno è loggato 
  const [user, setUser] = useState(undefined);


  const [dirty, setDirty] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);

  // const [animals, setAnimals] = useState([]);
  // const [animalsImages, setAnimalsImages] = useState([]);

  /*
  const getAllAnimals = async () => {
    const allAnimals = await API.getAllAnimals();
    setAnimals(allAnimals);
  }

  const getAnimalsImages = async () => {
    try {
      const images = await API.getAnimalsImages();
      setAnimalsImages(images);
    } catch (error) {
      console.error(error);
    }


  };

  */




  useEffect(() => {
    const checkAuth = async () => {
      try {
        console.log(await API.tickExerciseDailyTraining(12))
      } catch (err) {
        // NO need to do anything: user is simply not yet authenticated
        //handleError(err);
      }
    };
   
    //getAllAnimals();
    //getAnimalsImages();
    checkAuth();
  }, []);





  return (
    <BrowserRouter>
      <Routes>
        
        <Route path='/'
          element={<HomePage
            user={user}
            loggedIn={loggedIn}
            />}
        />

        <Route path='/three-scene' element={<ThreeScene />} />
        <Route path='/three-fiber' element={<ThreeFiber />} />
        
        <Route path='*' element={<DefaultRoute />} />
      </Routes>

    </BrowserRouter>

  );
}

export default App

