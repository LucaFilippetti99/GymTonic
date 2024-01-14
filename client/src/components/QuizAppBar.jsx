import * as React from 'react';
import { useState } from 'react';
import Toolbar from '@mui/material/Toolbar';
import MuiAppBar from '@mui/material/AppBar';
import { Box, Typography, IconButton, Dialog, DialogContent, DialogContentText } from '@mui/material';
import Grid from '@mui/material/Unstable_Grid2';
import LinearProgress from '@mui/material/LinearProgress';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import CloseIcon from '@mui/icons-material/Close';

const GridItem = ({ xs, children, ...props }) => (
  <Grid xs={xs} container alignItems="center" {...props}>
    <Typography color="inherit" noWrap sx={{ flexGrow: 1 }}>
      {children}
    </Typography>
  </Grid>
);

const HelpDialog = ({ open, handleClose }) => (
  <Dialog open={open} onClose={handleClose} >
    <IconButton color="inherit" onClick={handleClose} sx={{ marginRight: 'auto' }}>
      <CloseIcon />
    </IconButton>
    <Typography variant="h4" component="div" sx={{ flexGrow: 1, textAlign: 'center', fontWeight: 'bold' }}>
      Help
    </Typography>
    <DialogContent sx={{ textAlign: 'center' }}>
      <DialogContentText sx={{ typography: 'body1', fontWeight: 'medium' }} >
        {"Complete all the Quizzes to reach the final level:"}
      </DialogContentText>
      <img src="\badge4.svg" alt="MaxLv" style={{ width: '40%', height: 'auto' }} />
      <Typography variant="h4" component="div" sx={{ flexGrow: 1, textAlign: 'center', fontWeight: 'bold' }}>
        How:
      </Typography>
      <DialogContentText sx={{ typography: 'body1', fontWeight: 'medium' }} >
        <br />
        {"Complete a certain number of exercises belonging to the same muscle group to unlock a specific Quiz."}
        <br /><br />
      </DialogContentText>
      <Typography sx={{ typography: 'body1', fontWeight: 'bold' }}>
        {"Complete one quiz"}
      </Typography>
      <DialogContentText sx={{ typography: 'body1', fontWeight: 'medium' }} >
        {"by answering correctly to increase your current level."}
        <br /><br />
        {"You can try a quiz any number of times, even if you have already passed it."}
      </DialogContentText>
    </DialogContent>
  </Dialog>
);

function UserTitle({ userLevel }) {

  if (userLevel.level >= 0 && userLevel.level <= 4) {
    return (
      <GridItem xs={8} sx={{ marginBottom: 2 }}>
        Beginner
      </GridItem>
    );
  }
  else if (userLevel.level >= 5 && userLevel.level <= 9) {
    return (
      <GridItem xs={8} sx={{ marginBottom: 2 }}>
        Determined Athlete
      </GridItem>
    );
  }
  else if (userLevel.level >= 10 && userLevel.level <= 14){
    return (
      <GridItem xs={8} sx={{ marginBottom: 2 }}>
        Master Of Endurance
      </GridItem>
    );
  }
  else {
    return (
      <GridItem xs={8} sx={{ marginBottom: 2 }}>
        Fitness Champion
      </GridItem>
    );
  }

}


export default function QuizAppBar(props) {
  const { title, userLevel } = props;
  const progress = (userLevel.level / 5) * 100;

  const [open, setOpen] = useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <MuiAppBar>
        <Toolbar sx={{ minHeight: 100, height: 100 }}>
          <Box sx={{ flexGrow: 1 }}>
            <Grid container spacing={3}>
              <GridItem xs={2} />
              <Grid xs={8} container alignItems="center" sx={{ marginTop: 2 }}>
                <Typography component="h1" variant="h6" color="inherit" noWrap sx={{ flexGrow: 1 }}> {title} </Typography>
              </Grid>
              <Grid xs={2} container alignItems="center" sx={{ marginTop: 0.5 }}>
                <IconButton color="inherit" onClick={handleClickOpen}>
                  <InfoOutlinedIcon />
                </IconButton>

                <HelpDialog open={open} handleClose={handleClose} />

              </Grid>
              <GridItem xs={3}>Level:</GridItem>
              <GridItem xs={6}>
                <LinearProgress variant="determinate" value={progress} sx={{ height: '10px' }} color="secondary" />
              </GridItem>
              <GridItem xs={3}>{userLevel.level}</GridItem>
              <GridItem xs={2} />
              <UserTitle userLevel={userLevel} />
              <GridItem xs={2} />
            </Grid>
          </Box>
        </Toolbar>
      </MuiAppBar>
    </Box>
  );
}
