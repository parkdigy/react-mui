import React from 'react';
import { HomeProps as Props } from './Home.types';
import { Box } from '@mui/material';
import { mergeSx, useBreakpoint, useBreakpointSxValue, useParseSxValue } from '../../../../src';

export const Home = ({ color: initColor = { xs: 'secondary', sm: 'error', md: 'warning', lg: 'primary' } }: Props) => {
  /********************************************************************************************************************
   * Use
   * ******************************************************************************************************************/

  const breakPoint = useBreakpoint();
  const parseSxValue = useParseSxValue();
  const color = useBreakpointSxValue(initColor);

  /********************************************************************************************************************
   * Render
   * ******************************************************************************************************************/

  return (
    <Box
      sx={mergeSx(
        { color: 'magenta' },
        {
          color: parseSxValue('color', color, (value) => {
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
      react-mui ({breakPoint})
    </Box>
  );
};

export default Home;
