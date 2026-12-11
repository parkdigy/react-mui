import type { AllSystemCSSProperties, ResponsiveStyleValue, SystemCssProperties } from '@mui/system';
import type { Theme } from '@mui/material';

type CssValue = string | number | readonly (string | number)[] | undefined;
type SxValue<Value> = ResponsiveStyleValue<Value> | readonly (Value | null)[];

export function parseSxValue<
  Name extends keyof AllSystemCSSProperties,
  const Value extends CssValue = AllSystemCSSProperties[Name],
>(
  name: Name,
  value: SxValue<Value> | null,
  callback: (value: NonNullable<NoInfer<Value>>) => AllSystemCSSProperties[Name]
): ResponsiveStyleValue<AllSystemCSSProperties[Name]> | null;
export function parseSxValue<
  T extends Theme,
  Name extends keyof AllSystemCSSProperties,
  const Value extends CssValue = AllSystemCSSProperties[Name],
>(
  theme: T,
  name: Name,
  value: SxValue<Value> | ((theme: T) => SxValue<Value>) | null,
  callback: (value: NonNullable<NoInfer<Value>>) => AllSystemCSSProperties[Name]
): SystemCssProperties<T>[Name];
export function parseSxValue<T extends Theme, Value, Result>(
  ...args:
    | [
        name: keyof AllSystemCSSProperties,
        value: SxValue<Value> | null,
        callback: (value: NonNullable<Value>) => Result,
      ]
    | [
        theme: T,
        name: keyof AllSystemCSSProperties,
        value: SxValue<Value> | ((theme: T) => SxValue<Value>) | null,
        callback: (value: NonNullable<Value>) => Result,
      ]
): ResponsiveStyleValue<Result | undefined> | null {
  const [theme, , value, callback] = args.length === 3 ? ([undefined, ...args] as const) : args;
  const transform = (item: Value | null | undefined) => {
    if (item === null) return null;
    if (item === undefined) return undefined;
    return callback(item);
  };

  const resolved =
    theme !== undefined && typeof value === 'function'
      ? (value as (theme: T) => SxValue<Value>)(theme)
      : value;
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
