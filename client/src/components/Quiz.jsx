import { CheckCircleOutlineOutlined, HighlightOffOutlined } from '@mui/icons-material';
import { Box, Chip, ListItem, Grid, ListItemText, Stack, Typography } from '@mui/material';
import { styled, createTheme, ThemeProvider } from '@mui/material/styles';
import Button from '@mui/material/Button';
import * as React from 'react';
import MyAppBar from './MyAppBar';

const Item = styled('div')(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
  borderColor: theme.palette.mode === 'dark' ? '#444d58' : '#ced7e0',
  padding: theme.spacing(1),
  textAlign: 'center',
}));

export default function Quiz(props) {

  const { muscleGroups, quizzes } = props;

  return (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={5}>
        <Item><MyAppBar title="Quiz" /></Item>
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
              {/* Inserisci qui il numero o il tasto cliccabile nella parte inferiore a destra */}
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
  );
}
