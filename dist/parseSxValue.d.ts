import type { AllSystemCSSProperties, ResponsiveStyleValue, SystemCssProperties } from '@mui/system';
import type { Theme } from '@mui/material';
type CssValue = string | number | readonly (string | number)[] | undefined;
type SxValue<Value> = ResponsiveStyleValue<Value> | readonly (Value | null)[];
export declare function parseSxValue<Name extends keyof AllSystemCSSProperties, const Value extends CssValue = AllSystemCSSProperties[Name]>(name: Name, value: SxValue<Value> | null, callback: (value: NonNullable<NoInfer<Value>>) => AllSystemCSSProperties[Name]): ResponsiveStyleValue<AllSystemCSSProperties[Name]> | null;
export declare function parseSxValue<T extends Theme, Name extends keyof AllSystemCSSProperties, const Value extends CssValue = AllSystemCSSProperties[Name]>(theme: T, name: Name, value: SxValue<Value> | ((theme: T) => SxValue<Value>) | null, callback: (value: NonNullable<NoInfer<Value>>) => AllSystemCSSProperties[Name]): SystemCssProperties<T>[Name];
export {};
