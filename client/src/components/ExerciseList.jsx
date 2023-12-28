import * as React from 'react';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import API from '../API';


export default function ExerciseList(props) {
    const { exercises } = props;

    const [dailyTrainingExercises, setDailyTrainingExercises] = React.useState([]);

    React.useEffect(() => {
      async function getDailyTrainingExercises() {
        try {
          const dailyTrainingExercises = await API.getDailyTraining();
          setDailyTrainingExercises(dailyTrainingExercises);
        } catch (err) {
            console.error('Error fetching daily training exercises', err);
        }
      }
      getDailyTrainingExercises();
    }, []);

    const removeFromDailyTraining = async (idexercise) => {
      try {
        //await API.removeExerciseDailyTraining(idexercise);
        const result = await API.removeExerciseDailyTraining(idexercise);
        console.log(result);
        const exercise = dailyTrainingExercises.find(e => e.idexercise !== idexercise);
        setDailyTrainingExercises(exercise);
      } catch (err) {
        console.error('Error removing exercise from daily training', err);
      }
    };

    const addToDailyTraining = async (idexercise) => {
      try {
        await API.addExerciseDailyTraining(idexercise);
        const exercise = exercises.find(e => e.idexercise === idexercise);
        setDailyTrainingExercises([...dailyTrainingExercises, exercise]);
      } catch (err) {
        console.error('Error adding exercise to daily training', err);
      }
    };
  
    function generate(element) {
        return exercises.map((exercise, index) =>
          React.cloneElement(element, {
            key: index,
            children: React.cloneElement(element.props.children, {
              primary: exercise.exname,
            }),
            secondaryAction: (
              <IconButton edge="end" aria-label="delete"                                 
                onClick={() => {
                  if (dailyTrainingExercises.some((dailyExercise) => dailyExercise.idex === exercise.idex)) {
                    removeFromDailyTraining(exercise.idex);
                  } else {
                    addToDailyTraining(exercise.idex);
                  }
                }}>
                {dailyTrainingExercises.some((dailyExercise) => dailyExercise.idex === exercise.idex) ? <DeleteIcon /> : <AddIcon />}
              </IconButton>
            ),
          })
        );
      }
    
      return (
        <Box sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
          <nav aria-label="main mailbox folders">
            <List>
              {generate(
                <ListItem>
                  <ListItemText primary="Single-line item" />
                </ListItem>
              )}
            </List>
          </nav>
        </Box>
      );
    }