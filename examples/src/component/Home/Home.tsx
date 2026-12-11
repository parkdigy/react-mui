import React from 'react';
import { HomeProps as Props } from './Home.types';
import { Box, useTheme } from '@mui/material';
import { mergeSx, parseSxValue } from '../../../../src';

export const Home = ({ color = 'primary' }: Props) => {
  const theme = useTheme();
  return (
    <Box
      sx={mergeSx(
        { color: 'magenta' },
        {
          color: parseSxValue(theme, 'color', color, (value) => {
            switch (value) {
              case 'primary':
              case 'secondary':
              case 'error':
              case 'info':
              case 'success':
              case 'warning':
                return `${value}.main`;
              default:
                return value;
            }
          }),
        }
      )}
    >
      react-mui
    </Box>
  );
};

export default Home;
