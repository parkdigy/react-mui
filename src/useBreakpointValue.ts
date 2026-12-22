import { useTheme } from '@mui/material';
import type { Theme } from '@mui/material';
import type { Breakpoint } from '@mui/material/styles';
import { useBreakpoint } from './useBreakpoint';

type SxValue<Value> =
  Value | readonly (Value | null | undefined)[] | Readonly<Record<string, Value | null | undefined>>;

type Input = SxValue<unknown> | ((theme: Theme) => SxValue<unknown> | null | undefined) | null | undefined;
type ExtractValue<T> = T extends (theme: Theme) => infer R
  ? ExtractValue<R>
  : T extends readonly (infer Item)[]
    ? NonNullable<Item>
    : T extends Readonly<Partial<Record<Breakpoint, unknown>>>
      ? NonNullable<T[keyof T]>
      : NonNullable<T>;

export function useBreakpointValue<const Values extends Record<string, Input>>(
  values: Values & { [Key in keyof Values]: Key extends Breakpoint ? never : Values[Key] }
): { [Key in keyof Values]: ExtractValue<Values[Key]> | undefined };
export function useBreakpointValue<const Value extends Input>(value: Value): ExtractValue<Value> | undefined;
export function useBreakpointValue(value: Input | Record<string, Input>): unknown {
  const theme = useTheme();
  const breakpoint = useBreakpoint();
  const { keys, values } = theme.breakpoints;
  const ordered = [...keys].sort((a, b) => values[a] - values[b]);
  const resolve = (input: Input): unknown => {
    const resolved = typeof input === 'function' ? input(theme) : input;
    if (resolved == null) return undefined;
    if (typeof resolved !== 'object') return resolved;

    const array = Array.isArray(resolved) ? (resolved as readonly unknown[]) : undefined;
    const object = array ? undefined : (resolved as Readonly<Record<string, unknown>>);

    for (let index = ordered.indexOf(breakpoint); index >= 0; index -= 1) {
      const key = ordered[index];
      if (key === undefined) continue;
      const item = array ? array[index] : object?.[key];
      if (item != null) return item;
    }

    return undefined;
  };

  if (value != null && typeof value === 'object' && !Array.isArray(value)) {
    const entries = Object.entries(value);
    if (entries.some(([key]) => !keys.includes(key as Breakpoint))) {
      const result: Record<string, unknown> = {};
      for (const [key, input] of entries) result[key] = resolve(input as Input);
      return result;
    }
  }
  return resolve(value as Input);
}
