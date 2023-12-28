import * as React from 'react';
import Box from '@mui/system/Box';
import Stack from '@mui/system/Stack';
import MyAppBar from './MyAppBar';
import NestedList from './NestedListMuscleGroups';
import styled from '@mui/system/styled';

const Item = styled('div')(({ theme }) => ({
    backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
    border: '1px solid',
    borderColor: theme.palette.mode === 'dark' ? '#444d58' : '#ced7e0',
    padding: theme.spacing(1),
    borderRadius: '4px',
    textAlign: 'center',
  }));

export default function Exercises() {

  return (
    <Box sx={{ width: '100%' }}>
    <Stack spacing={2}>
      <Item><MyAppBar title="Exercises" /></Item>
      <Item>  <NestedList /></Item>
    </Stack>
  </Box>


  );
}
