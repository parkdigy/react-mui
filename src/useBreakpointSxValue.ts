import { useTheme } from '@mui/material';
import type { Theme } from '@mui/material';
import { useBreakpoint } from './useBreakpoint';

type CssValue = string | number | readonly (string | number)[] | undefined;
type SxValue<Value> =
  Value | readonly (Value | null | undefined)[] | Readonly<Record<string, Value | null | undefined>>;

export function useBreakpointSxValue<const Value extends CssValue>(
  value: SxValue<Value> | ((theme: Theme) => SxValue<Value> | null | undefined) | null | undefined
): NonNullable<Value> | undefined {
  const theme = useTheme();
  const breakpoint = useBreakpoint();
  const resolved = typeof value === 'function' ? value(theme) : value;
  if (resolved == null) return undefined;
  if (typeof resolved !== 'object') return resolved;

  const { keys, values } = theme.breakpoints;
  const ordered = [...keys].sort((a, b) => values[a] - values[b]);
  const array = Array.isArray(resolved) ? (resolved as readonly (Value | null | undefined)[]) : undefined;
  const object = array ? undefined : (resolved as Readonly<Record<string, Value | null | undefined>>);

  for (let index = ordered.indexOf(breakpoint); index >= 0; index -= 1) {
    const key = ordered[index];
    if (key === undefined) continue;
    const item = array ? array[index] : object?.[key];
    if (item != null) return item;
  }

  return undefined;
}
