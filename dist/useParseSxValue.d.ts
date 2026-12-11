import type { Theme } from '@mui/material';
import type { AllSystemCSSProperties, ResponsiveStyleValue, SystemCssProperties } from '@mui/system';
type CssValue = string | number | readonly (string | number)[] | undefined;
type SxValue<Value> = ResponsiveStyleValue<Value> | readonly (Value | null)[];
type SxInput<Value> = SxValue<Value> | ((theme: Theme) => SxValue<Value>) | null;
export declare function useParseSxValue(): <Name extends keyof AllSystemCSSProperties, const Value extends CssValue = AllSystemCSSProperties[Name]>(name: Name, value: SxInput<Value>, callback: (value: NonNullable<NoInfer<Value>>) => AllSystemCSSProperties[Name]) => SystemCssProperties<Theme>[Name];
export {};
