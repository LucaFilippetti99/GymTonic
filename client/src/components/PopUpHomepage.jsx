import React from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Typography } from '@mui/material';

const PopupHP = ({ open, handleClose, title, content }) => {
  return (
    <Dialog open={open} onClose={handleClose}>
      <DialogTitle style={{ textAlign: 'center' }}>
        <Typography fontWeight="bold">
          {title}
        </Typography>
      </DialogTitle>
      <DialogContent>
        {content}
        <Typography fontWeight="bold" style={{ textAlign: 'center' }}>
          Tap on one exercise for further details
        </Typography>
      </DialogContent>
    </Dialog>
  );
};

export default PopupHP;

