import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import { Container } from 'react-bootstrap';
import { useEffect, useState } from 'react';

import { BrowserRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import { LoginForm } from './AuthComponents';
import { API } from './API';
import './App.css'
import { HomePage } from './HomePage';

function DefaultRoute() {
  return (
    <Container className='App'>
      <h1>Route errata</h1>
      <Link to='/'>Tornare alla Home Page</Link>
    </Container>
  );
}

function App() {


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
        // here you have the user info, if already logged in
        const user = await API.getUserInfo();
        setLoggedIn(true);
        setUser(user);
      } catch (err) {
        // NO need to do anything: user is simply not yet authenticated
        //handleError(err);
      }
    };
   
    //getAllAnimals();
    //getAnimalsImages();
    checkAuth();
  }, []);


  const doLogOut = async () => {
    await API.logOut();
    setLoggedIn(false);
    setUser(undefined);
    /* set state to empty if appropriate */
  }


  const loginSuccessful = (user) => {
    setUser(user);
    setLoggedIn(true);
    setDirty(true);  // load latest version of data, if appropriate
  }



  return (
    <BrowserRouter>
      <Routes>
{
        
        <Route path='/'
          element={<HomePage
            user={user}
            logout={doLogOut}
            loggedIn={loggedIn}
            />}
        />
        
          }


        <Route path='/login'
          element={loggedIn ? <Navigate replace to='/' /> : <LoginForm loginSuccessful={loginSuccessful} />} />

        <Route path='*' element={<DefaultRoute />} />
      </Routes>

    </BrowserRouter>

  );
}

export default App

