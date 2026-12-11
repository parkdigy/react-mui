import React from 'react';
import { HomeProps as Props } from './Home.types';
import { Box } from '@mui/material';
import { mergeSx, parseSxValue } from '../../../../src';

export const Home = ({}: Props) => {
  return (
    <Box
      sx={mergeSx(
        {
          color: parseSxValue('color', 'blue', (v) => (v === 'blue' ? '#0000ff' : v)),
        },
        { color: 'magenta' }
      )}
    >
      react-mui
    </Box>
  );
};

export default Home;
