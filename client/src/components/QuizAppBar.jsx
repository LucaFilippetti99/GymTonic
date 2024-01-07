import * as React from 'react';
import Toolbar from '@mui/material/Toolbar';
import MuiAppBar from '@mui/material/AppBar';
import { styled } from '@mui/material/styles';
import { Box, Typography, Stack } from '@mui/material';
import Grid from '@mui/material/Unstable_Grid2'; // Grid version 2
import LinearProgress from '@mui/material/LinearProgress';

const Item = styled('div')(({ theme }) => ({
  backgroundColor: '#fff',
  borderColor: '#ced7e0',
  padding: theme.spacing(1),
  textAlign: 'center',
}));

export default function QuizAppBar(props) {

  const { title, userLevel } = props;

  const progress = (userLevel.level / 5) * 100;

  /*return (
    <Box sx={{ width: '100%' }}>
      <MuiAppBar>
        <Toolbar>
          <Grid container alignItems="center">
            <Grid item xs={6}>
              <Typography
                component="h1"
                variant="h6"
                color="inherit"
                noWrap
                sx={{ flexGrow: 1 }}
              >
                {title}
              </Typography>
            </Grid>
            <Grid item xs={6}>
              <Item>
                <Stack spacing={1} direction="column">
                  <Typography variant="h6" color="text.primary">Livello: {userLevel.level}</Typography>
                  <Box sx={{ width: '100%' }}>
                    <LinearProgress variant="determinate" value={progress} sx={{ height: '10px' }} color="secondary" />
                  </Box>
                </Stack>
              </Item>
            </Grid> 
          </Grid> 
        </Toolbar>
      </MuiAppBar>
    </Box>
  );
}
*/

  return (
    <Box sx={{ width: '100%' }}>
      <MuiAppBar>
        <Toolbar>
          <Box sx={{ flexGrow: 1 }}>
            <Grid container spacing={3}>
              <Grid xs={2}>
                <Typography color="inherit" noWrap sx={{ flexGrow: 1 }}></Typography>
              </Grid>
              <Grid xs={8}>
                <Typography
                  component="h1"
                  variant="h6"
                  color="inherit"
                  noWrap
                  sx={{ flexGrow: 1 }}
                >
                  {title}
                </Typography>
              </Grid>
              <Grid xs={2}>
                <Typography color="inherit" noWrap sx={{ flexGrow: 1 }}></Typography>
              </Grid>
              <Grid xs={2}>
                <Item></Item>
              </Grid>
              <Grid xs={8}>
                  <Typography color="inherit" noWrap sx={{ flexGrow: 1 }}>
                    <LinearProgress variant="determinate" value={progress} sx={{ height: '10px' }} color="secondary" />
                  </Typography>
              </Grid>
              <Grid xs={2}>
                <Item></Item>
              </Grid>
            </Grid>
          </Box>
        </Toolbar>
      </MuiAppBar>
    </Box>
  );
}
