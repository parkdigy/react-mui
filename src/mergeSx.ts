import type { SxProps, Theme } from '@mui/material';

export function mergeSx(...args: (SxProps<Theme> | undefined)[]): SxProps<Theme> {
  return args.reduce<Extract<SxProps<Theme>, readonly unknown[]>>(
    (merged, sx) => (sx ? merged.concat(sx) : merged),
    []
  );
}
