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
import Exercise from './components/Exercise';
import Quiz from './components/Quiz';
import DailyTraining from './components/DailyTraining';
import { useEffect, useState } from 'react';
import API from './API';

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


  const [muscleGroups, setMuscleGroups] = useState([]);
  const [exercises, setExercises] = useState([]);
  const [message, setMessage] = useState('');
  const [quizzes, setQuizzes] = useState([]);
  const [dailyTraining, setDailyTraining] = useState([]);


    // If an error occurs, the error message will be shown in a toast.
    const handleErrors = (err) => {
      let msg = '';
      if (err.error) msg = err.error;
      else if (String(err) === "string") msg = String(err);
      else msg = "Unknown Error";
      setMessage(msg); // WARN: a more complex application requires a queue of messages. In this example only last error is shown.
    }

    useEffect(() => {
      const init = async () => {
        try {
            const muscleGroupsToLoad = await API.getMuscleGroups();
            const exercisesToLoad = await API.getAllExercises();
            const quizzesToLoad = await API.getAllQuizzes();
            const dailyTrainingToLoad = await API.getDailyTraining();
            setQuizzes(quizzesToLoad);
            setMuscleGroups(muscleGroupsToLoad);
            setExercises(exercisesToLoad);
            setDailyTraining(dailyTrainingToLoad);
          }
        catch (err) {
          handleErrors(err);
        }
      };
      init();
    }, []);

  return (
    <BrowserRouter>

    <ThemeProvider theme={defaultTheme}>
      <Box sx={{ display: 'flex' }}>
        <CssBaseline />
        <Routes>
      <Route path='/' element={<Homepage muscleGroups={muscleGroups} exercises={exercises}/>} />
      <Route path='/exercises' element={<Exercises muscleGroups={muscleGroups} exercises={exercises}/>} />
      <Route path='/exercise/:id' element={<Exercise muscleGroups={muscleGroups} exercises={exercises} dailyTraining={dailyTraining}/>} />
      <Route path='/dailytraining' element={<DailyTraining />} />
      <Route path='/quiz' element={<Quiz muscleGroups={muscleGroups} quizzes={quizzes}/>} />
      <Route path='*' element={<DefaultRoute />} />
    </Routes>
          <FixedBottomNavigation/>
      </Box>
    </ThemeProvider>
    </BrowserRouter>
  );
}

export default App

