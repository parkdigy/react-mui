import type { Theme } from '@mui/material';
import type { Breakpoint } from '@mui/material/styles';
type CssValue = string | number | readonly (string | number)[] | undefined;
type SxValue<Value> = Value | readonly (Value | null | undefined)[] | Readonly<Record<string, Value | null | undefined>>;
type Input = SxValue<CssValue> | ((theme: Theme) => SxValue<CssValue> | null | undefined) | null | undefined;
type ExtractValue<T> = T extends (theme: Theme) => infer R ? ExtractValue<R> : T extends readonly (infer Item)[] ? NonNullable<Item> : T extends Readonly<Record<string, infer Item>> ? NonNullable<Item> : NonNullable<T>;
export declare function useBreakpointSxValue<const Values extends Record<string, Input>>(values: Values & {
    [Key in keyof Values]: Key extends Breakpoint ? never : Values[Key];
}): {
    [Key in keyof Values]: ExtractValue<Values[Key]> | undefined;
};
export declare function useBreakpointSxValue<const Value extends Input>(value: Value): ExtractValue<Value> | undefined;
export {};
