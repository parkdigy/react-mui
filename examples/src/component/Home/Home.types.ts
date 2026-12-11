import type { Theme } from '@mui/material';
import type { AllSystemCSSProperties, ResponsiveStyleValue } from '@mui/system';

type Color = 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning';
type ResponsiveColor = ResponsiveStyleValue<Color | AllSystemCSSProperties['color']>;
type TColor = ResponsiveColor | ((theme: Theme) => ResponsiveColor) | null;

export interface HomeProps {
  color?: TColor;
}
