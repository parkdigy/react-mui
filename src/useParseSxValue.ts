import { useCallback } from 'react';
import { useTheme } from '@mui/material';
import type { Theme } from '@mui/material';
import type { AllSystemCSSProperties, ResponsiveStyleValue, SystemCssProperties } from '@mui/system';

type CssValue = string | number | readonly (string | number)[] | undefined;
type SxValue<Value> = ResponsiveStyleValue<Value> | readonly (Value | null)[];
type SxInput<Value> = SxValue<Value> | ((theme: Theme) => SxValue<Value>) | null;

function convertSxValue<Name extends keyof AllSystemCSSProperties, Value extends CssValue>(
  theme: Theme,
  name: Name,
  value: SxInput<Value>,
  callback: (value: NonNullable<Value>) => AllSystemCSSProperties[Name]
): SystemCssProperties<Theme>[Name];
function convertSxValue<Value, Result>(
  ...[theme, , value, callback]: [
    theme: Theme,
    name: keyof AllSystemCSSProperties,
    value: SxInput<Value>,
    callback: (value: NonNullable<Value>) => Result,
  ]
): ResponsiveStyleValue<Result | undefined> | null {
  const transform = (item: Value | null | undefined) => {
    if (item === null) return null;
    if (item === undefined) return undefined;
    return callback(item);
  };

  const resolved = typeof value === 'function' ? (value as (theme: Theme) => SxValue<Value>)(theme) : value;
  if (resolved === null) return null;
  if (resolved === undefined) return undefined;
  if (Array.isArray(resolved)) return (resolved as readonly (Value | null)[]).map(transform);

  if (typeof resolved === 'object') {
    const breakpoints = resolved as Record<string, Value | null>;
    const result: Record<string, Result | null | undefined> = {};
    for (const [key, item] of Object.entries(breakpoints)) {
      result[key] = transform(item);
    }
    return result;
  }

  return transform(resolved as Value);
}

export function useParseSxValue() {
  const theme = useTheme();

  return useCallback(
    <Name extends keyof AllSystemCSSProperties, const Value extends CssValue = AllSystemCSSProperties[Name]>(
      name: Name,
      value: SxInput<Value>,
      callback: (value: NonNullable<NoInfer<Value>>) => AllSystemCSSProperties[Name]
    ) => convertSxValue<Name, Value>(theme, name, value, callback),
    [theme]
  );
}
