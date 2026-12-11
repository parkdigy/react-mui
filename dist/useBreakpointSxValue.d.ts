import type { Theme } from '@mui/material';
type CssValue = string | number | readonly (string | number)[] | undefined;
type SxValue<Value> = Value | readonly (Value | null | undefined)[] | Readonly<Record<string, Value | null | undefined>>;
export declare function useBreakpointSxValue<const Value extends CssValue>(value: SxValue<Value> | ((theme: Theme) => SxValue<Value> | null | undefined) | null | undefined): NonNullable<Value> | undefined;
export {};
