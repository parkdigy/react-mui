import type { AllSystemCSSProperties, ResponsiveStyleValue, SystemCssProperties } from '@mui/system';
import type { Theme } from '@mui/material';

export function parseSxValue<Name extends keyof AllSystemCSSProperties>(
  name: Name,
  value: ResponsiveStyleValue<AllSystemCSSProperties[Name]> | null,
  callback: (value: AllSystemCSSProperties[Name]) => AllSystemCSSProperties[Name]
): ResponsiveStyleValue<AllSystemCSSProperties[Name]> | null;
export function parseSxValue<T extends Theme, Name extends keyof SystemCssProperties<T>>(
  theme: T,
  name: Name,
  value: SystemCssProperties<T>[Name],
  callback: (value: AllSystemCSSProperties[Name]) => AllSystemCSSProperties[Name]
): SystemCssProperties<T>[Name];
export function parseSxValue<T extends Theme, CssValue>(
  ...args:
    | [
        name: keyof AllSystemCSSProperties,
        value: ResponsiveStyleValue<CssValue> | null,
        callback: (value: CssValue) => CssValue,
      ]
    | [
        theme: T,
        name: keyof AllSystemCSSProperties,
        value: ResponsiveStyleValue<CssValue> | ((theme: T) => ResponsiveStyleValue<CssValue>) | null,
        callback: (value: CssValue) => CssValue,
      ]
): ResponsiveStyleValue<CssValue> | null {
  const [theme, , value, callback] = args.length === 3 ? ([undefined, ...args] as const) : args;
  const transform = (item: CssValue | null) => {
    if (item == null) return item;
    return callback(item);
  };

  const resolved =
    theme !== undefined && typeof value === 'function'
      ? (value as (theme: T) => ResponsiveStyleValue<CssValue>)(theme)
      : value;
  if (resolved == null) return resolved;
  if (Array.isArray(resolved)) return (resolved as readonly (CssValue | null)[]).map(transform);

  if (typeof resolved === 'object') {
    const breakpoints = resolved as Record<string, CssValue | null>;
    const result: Record<string, CssValue | null> = {};
    for (const [key, item] of Object.entries(breakpoints)) {
      result[key] = transform(item);
    }
    return result;
  }

  return callback(resolved as CssValue);
}
