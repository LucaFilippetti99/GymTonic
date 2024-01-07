import { CheckCircleOutlineOutlined, HighlightOffOutlined } from '@mui/icons-material';
import { Box, Chip, Grid, ListItem, ListItemText, Stack, Typography } from '@mui/material';
import Button from '@mui/material/Button';
import LinearProgress from '@mui/material/LinearProgress';
import { styled } from '@mui/material/styles';
import * as React from 'react';
import MyAppBar from './MyAppBar';

const Item = styled('div')(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
  borderColor: theme.palette.mode === 'dark' ? '#444d58' : '#ced7e0',
  padding: theme.spacing(1),
  textAlign: 'center',
}));

export default function Quiz(props) {

  const { muscleGroups, quizzes, userLevel, questions, answers} = props;

  const progress = (userLevel.level / 5) * 100;

  return (
    <Item sx={{ overflowY: "scroll", maxHeight: '800px', width: '100%'}}
        container>
    <Box sx={{ width: '100%' }}>
      <Stack spacing={5}>
        <Item><MyAppBar title="Quiz" /></Item>
        <Item>
          <Typography variant="h6">Livello: {userLevel.level}</Typography>
          <LinearProgress variant="determinate" value={progress} />
        </Item>
        <Item>
          <Stack>
            {quizzes.map((quiz) => {

              const muscleGroup = muscleGroups.find(group => group.idmusclegroup == quiz.idmusclegroup);
              const label = `${muscleGroup.numdone}/${quiz.unlockat} exercises done`;

              return (
                <ListItem key={quiz.idquiz}
                >
                  <Grid container alignItems="center" >
                    <Grid item xs={7}>
                      <ListItemText
                        primary={
                          <Typography variant="body2">
                            {label}
                          </Typography>
                        }
                        secondary={
                          <Typography variant="body1">
                            {muscleGroup.musclegroup}
                          </Typography>
                        }
                      />
                    </Grid>
                    <Grid item xs={5}>
                      {
                        muscleGroup.numdone >= quiz.unlockat ?
                          <Stack>
                            {
                              quiz.passed ? (
                                <Chip
                                  label="Passed"
                                  icon={<CheckCircleOutlineOutlined />}
                                  variant="outlined"
                                  color="success"
                                />
                              ) : (
                                <Chip
                                  label="Not Passed"
                                  icon={<HighlightOffOutlined />}
                                  variant="outlined"
                                  color="error"
                                />
                              )
                            }
                            <Button>Try now</Button>
                          </Stack> :
                          <Typography align='center'>
                            Unlock at {quiz.unlockat} ex.
                          </Typography>
                      }
                    </Grid>
                  </Grid>
                </ListItem>
              );
            })}
          </Stack>
        </Item>
      </Stack>
    </Box>
    </Item>
  );
}
