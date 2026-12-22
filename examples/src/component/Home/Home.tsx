import React from 'react';
import { HomeProps as Props } from './Home.types';
import { Box } from '@mui/material';
import { mergeSx, useBreakpoint, useBreakpointSxValue, useBreakpointValue, useParseSxValue } from '../../../../src';

export const Home = ({
  fontSize: initFontSize = { xs: '1rem', sm: '1.5rem', md: '2rem', lg: '3rem' },
  color: initColor = { xs: 'secondary', sm: 'error', md: 'warning', lg: 'primary' },
  fullHeight: initFullHeight = { xs: true, lg: false },
}: Props) => {
  /********************************************************************************************************************
   * Use
   * ******************************************************************************************************************/

  const breakPoint = useBreakpoint();
  const parseSxValue = useParseSxValue();
  const { fontSize, color } = useBreakpointSxValue({ fontSize: initFontSize, color: initColor });
  const fullHeight = useBreakpointValue(initFullHeight);

  /********************************************************************************************************************
   * Render
   * ******************************************************************************************************************/

  return (
    <Box
      sx={mergeSx({
        fontSize,
        bgcolor: '#f5f5f5',
        height: fullHeight ? '100%' : 'auto',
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
      })}
    >
      react-mui ({breakPoint})
    </Box>
  );
};

export default Home;
