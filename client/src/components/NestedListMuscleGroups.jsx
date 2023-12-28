import * as React from 'react';
import ListSubheader from '@mui/material/ListSubheader';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Collapse from '@mui/material/Collapse';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import DraftsIcon from '@mui/icons-material/Drafts';
import SendIcon from '@mui/icons-material/Send';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import StarBorder from '@mui/icons-material/StarBorder';

export default function NestedList() {
  const [openArms, setOpenArms] = React.useState(false);
  const [openChest, setOpenChest] = React.useState(false);
  const [openBack, setOpenBack] = React.useState(false);

  const [openShoulder, setOpenShoulder] = React.useState(false);
  const [openLegs, setOpenLegs] = React.useState(false);
  const [openCalves, setOpenCalves] = React.useState(false);

  const handleClick = (open, setOpen) => {
    setOpen(!open);
  };

  return (
    <List
      sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}
      component="nav"
      aria-labelledby="nested-list-subheader"
    >
      <ListItemButton onClick={() => handleClick(openArms, setOpenArms)}>
      {open ? <ExpandLess /> : <ExpandMore />}
        <ListItemText primary="Arms" />
      </ListItemButton>
      <Collapse in={openArms} timeout="auto" unmountOnExit>
        <List component="div" disablePadding>
          <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="1" />
          </ListItemButton>
          <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="2" />
          </ListItemButton>
          <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="3" />
          </ListItemButton>
          <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="4" />
          </ListItemButton>
        </List>
      </Collapse>

      <ListItemButton onClick={() => handleClick(openChest, setOpenChest)}>
      {open ? <ExpandLess /> : <ExpandMore />}
        <ListItemText primary="Chest" />
      </ListItemButton>
      <Collapse in={openChest} timeout="auto" unmountOnExit>
        <List component="div" disablePadding>
        <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="1" />
          </ListItemButton>
          <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="2" />
          </ListItemButton>
          <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="3" />
          </ListItemButton>
          <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="4" />
          </ListItemButton>
        </List>
      </Collapse>

      <ListItemButton onClick={() => handleClick(openBack, setOpenBack)}>
      {open ? <ExpandLess /> : <ExpandMore />}
        <ListItemText primary="Back" />
      </ListItemButton>
      <Collapse in={openBack} timeout="auto" unmountOnExit>
        <List component="div" disablePadding>
        <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="1" />
          </ListItemButton>
          <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="2" />
          </ListItemButton>
          <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="3" />
          </ListItemButton>
          <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="4" />
          </ListItemButton>
        </List>
      </Collapse>

      <ListItemButton onClick={() => handleClick(openShoulder, setOpenShoulder)}>
      {open ? <ExpandLess /> : <ExpandMore />}
        <ListItemText primary="Shoulder" />
      </ListItemButton>
      <Collapse in={openShoulder} timeout="auto" unmountOnExit>
        <List component="div" disablePadding>
        <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="1" />
          </ListItemButton>
          <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="2" />
          </ListItemButton>
          <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="3" />
          </ListItemButton>
          <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="4" />
          </ListItemButton>
        </List>
      </Collapse>

      <ListItemButton onClick={() => handleClick(openLegs, setOpenLegs)}>
      {open ? <ExpandLess /> : <ExpandMore />}
        <ListItemText primary="Legs" />
      </ListItemButton>
      <Collapse in={openLegs} timeout="auto" unmountOnExit>
        <List component="div" disablePadding>
        <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="1" />
          </ListItemButton>
          <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="2" />
          </ListItemButton>
          <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="3" />
          </ListItemButton>
          <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="4" />
          </ListItemButton>
        </List>
      </Collapse>

      <ListItemButton onClick={() => handleClick(openCalves, setOpenCalves)}>
      {open ? <ExpandLess /> : <ExpandMore />}
        <ListItemText primary="Calves" />
      </ListItemButton>
      <Collapse in={openCalves} timeout="auto" unmountOnExit>
        <List component="div" disablePadding>
        <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="1" />
          </ListItemButton>
          <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="2" />
          </ListItemButton>
          <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="3" />
          </ListItemButton>
          <ListItemButton sx={{ pl: 8 }}>
            <ListItemText primary="4" />
          </ListItemButton>
        </List>
      </Collapse>
    </List>
  );
}