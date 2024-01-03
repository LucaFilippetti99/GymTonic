import * as React from 'react';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import Collapse from '@mui/material/Collapse';
import ExpandLess from '@mui/icons-material/ExpandLess';
import ExpandMore from '@mui/icons-material/ExpandMore';
import { styled } from '@mui/system';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';
import SearchIcon from '@mui/icons-material/Search';


const CustomList = styled(List)({
  width: '100%',
  maxWidth: 360,
  bgcolor: 'background.paper',
  maxHeight: '80vh',
  overflowY: 'auto',
  scrollbarWidth: 'thin', // Nasconde la scrollbar per i browser non basati su WebKit
  '&::-webkit-scrollbar': {
    display: 'none', // Nasconde la scrollbar per i browser basati su WebKit (es. Chrome, Safari)
  },
});

const SearchField = styled(TextField)({
  position: 'absolute',
  top: 0,
  right: 0,
  zIndex: 1,
  marginRight: '10px', // Aggiungi margine se necessario
});

export default function NestedList(props) {


  const [openStates, setOpenStates] = React.useState({});
  const [openInternalStates, setOpenInternalStates] = React.useState({});

  const { muscleGroups, exercises } = props;

  const uniqueBodyParts = [...new Set(muscleGroups.map(muscleGroup => muscleGroup.bodypart))];

  const [isSearchOpen, setIsSearchOpen] = React.useState(false);


  React.useEffect(() => {
    const initialState = {};
    const initialInternalState = {};

    uniqueBodyParts.forEach(bodyPart => {
      initialState[bodyPart.replace(/\s/g, '')] = false;
    });
    setOpenStates(initialState);

    muscleGroups.forEach((mC) => {
      initialInternalState[mC.bodypart + mC.musclegroup.replace(/\s/g, '')] = false;
    });
    setOpenInternalStates(initialInternalState);

  }, []);


  const handleClick = (menu) => {
    setOpenStates(prevStates => ({
      ...prevStates,
      [menu]: !prevStates[menu],
    }));
  };

  const handleInternalClick = (menu) => {
    setOpenInternalStates((prevInternalStates) => ({
      ...prevInternalStates,
      [menu]: !prevInternalStates[menu],
    }));
  };

  const toggleSearch = () => {
    setIsSearchOpen((prev) => !prev);
  };


  return (
    <CustomList
      component="nav"
      aria-labelledby="nested-list-subheader"
    >

      {uniqueBodyParts.map((bodyPart) => {

        const nomeStato = bodyPart.replace(/\s/g, '');
        return (
          <>
            <ListItemButton onClick={() => handleClick(nomeStato)}>
              {openStates[nomeStato] ? <ExpandLess /> : <ExpandMore />}
              <ListItemText primary={bodyPart} />
            </ListItemButton>

            <Collapse in={openStates[nomeStato]} timeout="auto" unmountOnExit>
              <List component="div" disablePadding>
                {muscleGroups.filter(mC => mC.bodypart === bodyPart).map(mC => {
                  const nomeStatoInterno = mC.bodypart.replace(/\s/g, '') + mC.musclegroup.replace(/\s/g, '');
                  return (
                    <>
                      <ListItemButton onClick={() => handleInternalClick(nomeStatoInterno)} sx={{ pl: 10 }}>
                        {openInternalStates[nomeStatoInterno] ? <ExpandLess /> : <ExpandMore />}
                        <ListItemText primary={mC.musclegroup} />
                      </ListItemButton>
                      <Collapse in={openInternalStates[nomeStatoInterno]} timeout="auto" unmountOnExit>
                        <List component="div" disablePadding>
                          {exercises.filter(ex => ex.idmusclegroup === mC.idmusclegroup).map(ex => {
                            return (
                              <ListItemButton key={ex.id} sx={{ pl: 14 }}>
                                <ListItemText primary={ex.exname} />
                              </ListItemButton>
                            );
                          })}

                        </List>
                      </Collapse>
                    </>
                  )

                })}

              </List>

            </Collapse>

            {isSearchOpen && (
        <SearchField
          variant="standard"
          placeholder="Search..."
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={toggleSearch}>
                  <SearchIcon />
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
      )}
      <IconButton onClick={toggleSearch} size="large" style={{ position: 'absolute', top: 0, right: 0, zIndex: 0 }}>
        <SearchIcon />
      </IconButton>
          </>
        );

      })

      }



    </CustomList>

  );
}

  