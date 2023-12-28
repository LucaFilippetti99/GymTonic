import * as React from 'react';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';

export default function ExerciseList(props) {
    const { exercises } = props;
  
    function generate(element) {
        return exercises.map((exercise, index) =>
          React.cloneElement(element, {
            key: index,
            children: React.cloneElement(element.props.children, {
              primary: exercise.exname,
            }),
            secondaryAction: (
              <IconButton edge="end" aria-label="delete">
                {exercise.indailytraining === 1 ? (
                  <DeleteIcon />
                ) : (
                  <AddIcon />
                )}
              </IconButton>
            ),
          })
        );
      }
    
      return (
        <Box sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}>
          <nav aria-label="main mailbox folders">
            <List>
              {generate(
                <ListItem>
                  <ListItemText primary="Single-line item" />
                </ListItem>
              )}
            </List>
          </nav>
        </Box>
      );
    }