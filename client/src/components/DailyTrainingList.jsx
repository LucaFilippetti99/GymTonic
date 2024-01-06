import * as React from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Checkbox from '@mui/material/Checkbox';
import IconButton from '@mui/material/IconButton';
import ChangeCircleOutlinedIcon from '@mui/icons-material/ChangeCircleOutlined';
import { Delete } from '@mui/icons-material';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../API';

export default function DailyTrainingList() {
  const [checked, setChecked] = React.useState([0]);
  const [dailyTraining, setDailyTraining] = React.useState([]);

  const navigate = useNavigate();


  useEffect(() => {
    const init = async () => {
      try {
          const dailyTrainingToLoad = await API.getDailyTraining();
          setDailyTraining(dailyTrainingToLoad);
        }
      catch (err) {
        console.log(err);
      }
    };
    init();
  }, []);


  const handleExerciseClick = (idex) => {
    navigate(`/exercises/${idex}`)
  };

  const handleToggle = (value) => () => {
    const currentIndex = checked.indexOf(value);
    const newChecked = [...checked];

    if (currentIndex === -1) {
      newChecked.push(value);
    } else {
      newChecked.splice(currentIndex, 1);
    }

    setChecked(newChecked);
  };

  return (
    <List sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
      {dailyTraining.map((exercise) => {
        const labelId = `checkbox-list-label-${exercise.idex}`;

        return (
          <ListItem
            key={exercise.idex}
            secondaryAction={
                <>
                <IconButton edge="end" aria-label="delete">
                <ChangeCircleOutlinedIcon />
                </IconButton>
                <IconButton edge="end" aria-label="delete">
                <Delete />
                </IconButton>
                </>
              }
          >
            <ListItemButton role={undefined} onClick={() => handleExerciseClick(exercise.idex)} dense>
              <ListItemIcon>
                <Checkbox
                  edge="start"
                  checked={checked.indexOf(exercise.idex) !== -1}
                  tabIndex={-1}
                  onChange={handleToggle(exercise.idex)}
                  disableRipple
                  inputProps={{ 'aria-labelledby': labelId }}
                />
              </ListItemIcon>
              <ListItemText id={labelId} primary={exercise.exname} />
            </ListItemButton>
          </ListItem>
        );
      })}
    </List>
  );
}