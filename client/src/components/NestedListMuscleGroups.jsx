import * as React from 'react';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Collapse from '@mui/material/Collapse';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
  
export default function NestedList() {
  const [openArms, setOpenArms] = React.useState(false);
  const [openChest, setOpenChest] = React.useState(false);
  const [openBack, setOpenBack] = React.useState(false);

  const [openShoulder, setOpenShoulder] = React.useState(false);
  const [openLegs, setOpenLegs] = React.useState(false);

  const handleClick = (open, setOpen) => {
    setOpen(!open);
  };

  return (
    <List
      sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}
      component="nav"
      aria-labelledby="nested-list-subheader"
    >
      <ListItemButton onClick={() => handleClick(openArms, setOpenArms)}
      >
      {openArms ? <ExpandLess /> : <ExpandMore />}
        <ListItemText primary="Arms" />
      </ListItemButton>
      <Collapse in={openArms} timeout="auto" unmountOnExit>
        <List component="div" disablePadding>
          <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="Biceps" />
          </ListItemButton>
          <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="Triceps" />
          </ListItemButton>
          <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="Forearms" />
          </ListItemButton>
        </List>
      </Collapse>

      <ListItemButton onClick={() => handleClick(openChest, setOpenChest)}>
      {openChest ? <ExpandLess /> : <ExpandMore />}
        <ListItemText primary="Chest" />
      </ListItemButton>
      <Collapse in={openChest} timeout="auto" unmountOnExit>
        <List component="div" disablePadding>
        <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="Upper chest" />
          </ListItemButton>
          <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="Lower chest" />
          </ListItemButton>
        </List>
      </Collapse>

      <ListItemButton onClick={() => handleClick(openBack, setOpenBack)}>
      {openBack ? <ExpandLess /> : <ExpandMore />}
        <ListItemText primary="Back" />
      </ListItemButton>
      <Collapse in={openBack} timeout="auto" unmountOnExit>
        <List component="div" disablePadding>
        <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="Latissimus Dorsi" />
          </ListItemButton>
          <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="Trapezius" />
          </ListItemButton>
          <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="Rhomboids" />
          </ListItemButton>
        </List>
      </Collapse>

      <ListItemButton onClick={() => handleClick(openShoulder, setOpenShoulder)}>
      {openShoulder ? <ExpandLess /> : <ExpandMore />}
        <ListItemText primary="Shoulder" />
      </ListItemButton>
      <Collapse in={openShoulder} timeout="auto" unmountOnExit>
        <List component="div" disablePadding>
        <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="Anterior Deltoid" />
          </ListItemButton>
          <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="Lateral Deltoid" />
          </ListItemButton>
          <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="Posterior Deltoid" />
          </ListItemButton>
        </List>
      </Collapse>

      <ListItemButton onClick={() => handleClick(openLegs, setOpenLegs)}>
      {openLegs ? <ExpandLess /> : <ExpandMore />}
        <ListItemText primary="Legs" />
      </ListItemButton>
      <Collapse in={openLegs} timeout="auto" unmountOnExit>
        <List component="div" disablePadding>
        <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="Quadriceps" />
          </ListItemButton>
          <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="Hamstrings" />
          </ListItemButton>
          <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="Glutes" />
          </ListItemButton>
          <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="Calves" />
          </ListItemButton>
        </List>
      </Collapse>
    </List>
  );
}