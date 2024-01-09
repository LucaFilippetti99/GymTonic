import React from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from '@mui/material';
import { List, ListItem } from '@mui/material';
import { Image } from 'mui-image';
import IconButton from '@mui/material/IconButton';
import { Grid, Box } from '@mui/material';
import API from '../API';
import ChangeCircleOutlinedIcon from '@mui/icons-material/ChangeCircleOutlined';




export default function SwapExercise(props) {

    const { swapOpen, setSwapOpen, musclegroup, exavailable } = props;

    return (
        <Dialog open={swapOpen} onClose={() => setSwapOpen(false)}>
            <DialogTitle style={{ textAlign: 'center' }}>
                <Typography fontWeight="bold">
                    {musclegroup}
                </Typography>
            </DialogTitle>
            <DialogContent>
                <List >
                    {exavailable.map((ex, index) => (
                        <ListItem key={index}>
                            <Grid container alignItems="center">
                            <Grid item xs={6}>
                            <Typography>{ex.exname}</Typography>
                            </Grid>
                            <Grid item xs={4}>
                            <Image src="vite.svg" showLoading />
                            </Grid>
                            <Grid item xs={2}>
                            <IconButton edge="end" aria-label="delete" onClick={
                                () => {
                                  /* TODO swap, devo rimuovere quello che ci stava prima e aggiungere quello nuovo sulla stessa riga
                                   */
                                  /* and swap in the daily training state array the element at that given index */
                                }
                              }>
                                <ChangeCircleOutlinedIcon />
                              </IconButton>
                            </Grid>
                            </Grid>
                        </ListItem>
                    ))}
                </List>
            </DialogContent>
        </Dialog>
    );
}

