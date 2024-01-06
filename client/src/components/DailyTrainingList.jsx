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
import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { styled } from '@mui/material/styles';
import API from '../API';
import { Button } from '@mui/material';

const BlinkingListItem = styled(ListItem)(({ theme }) => ({
  animation: `blinking 0.5s linear infinite`,
  '@keyframes blinking': {
    '0%': { opacity: 1 },
    '50%': { opacity: 0 },
    '100%': { opacity: 1 },
  },
}));


export default function DailyTrainingList() {
  const [dirty, setDirty] = React.useState(true);
  const [toRemove, setToRemove] = React.useState(0);
  const [checked, setChecked] = React.useState([0]);
  const [dailyTraining, setDailyTraining] = React.useState([]);

  const navigate = useNavigate();
  const toRemoveRef = useRef(toRemove);
  const timeoutIdRef = useRef(null);

  useEffect(() => {
    toRemoveRef.current = toRemove; // Update the ref whenever toRemove changes
  }, [toRemove]);

  useEffect(() => {
    setDirty(true);
  }, []);

  useEffect(() => {
    if (dirty) {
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
      setDirty(false);
    }
  }, [dirty]);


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
          toRemove === exercise.idex ?
            <BlinkingListItem
              key={exercise.idex}
              style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
            >
              <Button onClick={() => {
                setToRemove(0);
                clearTimeout(timeoutIdRef.current);
                }}>UNDO</Button>
            </BlinkingListItem>
            :
            <ListItem
              key={exercise.idex}
              secondaryAction={
                <>
                  <IconButton edge="end" aria-label="delete">
                    <ChangeCircleOutlinedIcon />
                  </IconButton>
                  <IconButton edge="end" aria-label="delete" onClick={async () => {
                    setToRemove(exercise.idex);
                    timeoutIdRef.current = setTimeout(async () => {
                      if (toRemoveRef.current) {
                        await API.removeExerciseDailyTraining(exercise.idex);
                        setDirty(true);
                      } 
                    }, 2000);
                  }}>
                    <Delete />
                  </IconButton>
                </>
              }
            >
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
              <ListItemButton role={undefined} onClick={() => handleExerciseClick(exercise.idex)} dense>
                <ListItemText id={labelId} primary={exercise.exname} />
              </ListItemButton>
            </ListItem>
        );
      })}
    </List>
  );
}