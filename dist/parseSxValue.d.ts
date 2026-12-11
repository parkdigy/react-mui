import type { AllSystemCSSProperties, ResponsiveStyleValue, SystemCssProperties } from '@mui/system';
import type { Theme } from '@mui/material';
export declare function parseSxValue<Name extends keyof AllSystemCSSProperties>(name: Name, value: ResponsiveStyleValue<AllSystemCSSProperties[Name]> | null, callback: (value: AllSystemCSSProperties[Name]) => AllSystemCSSProperties[Name]): ResponsiveStyleValue<AllSystemCSSProperties[Name]> | null;
export declare function parseSxValue<T extends Theme, Name extends keyof SystemCssProperties<T>>(theme: T, name: Name, value: SystemCssProperties<T>[Name], callback: (value: AllSystemCSSProperties[Name]) => AllSystemCSSProperties[Name]): SystemCssProperties<T>[Name];
