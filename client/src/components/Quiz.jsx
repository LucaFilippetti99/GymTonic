import { CheckCircleOutlineOutlined, HighlightOffOutlined } from '@mui/icons-material';
import { Box, Chip, ListItem, ListItemSecondaryAction, ListItemText, Stack, Typography } from '@mui/material';
import * as React from 'react';
import MyAppBar from './MyAppBar';

export default function Quiz(props) {

  const { muscleGroups, quizzes } = props;

  return (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={5}>
        <MyAppBar title="Quiz" />
        <Box sx={{ bgcolor: 'background.paper', paddingTop: '50px'}}>
          {quizzes.map((quiz) => {

            const muscleGroup = muscleGroups.find(group => group.idmusclegroup == quiz.idmusclegroup);
            const label = `${muscleGroup.musclegroup}: ${muscleGroup.numdone} exercises done`;

            return (
              <ListItem key={quiz.idquiz} disablePadding sx={{ marginLeft: '10px' }}>
                <ListItemText
                  primary={
                    <Typography variant="body1">
                      {label}
                    </Typography>
                  }
                  secondary={
                    <Typography variant="body2">
                      {muscleGroup.musclegroup}
                    </Typography>
                  }
                />
                <ListItemSecondaryAction>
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
                </ListItemSecondaryAction>
              </ListItem>
            );
          })}
        </Box>
      </Stack>
    </Box>
  );
}
