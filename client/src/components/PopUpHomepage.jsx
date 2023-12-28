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
      </DialogContent>
      <DialogActions>
      </DialogActions>
    </Dialog>
  );
};

export default PopupHP;

