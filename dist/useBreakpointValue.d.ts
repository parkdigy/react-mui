import type { Theme } from '@mui/material';
import type { Breakpoint } from '@mui/material/styles';
type SxValue<Value> = Value | readonly (Value | null | undefined)[] | Readonly<Record<string, Value | null | undefined>>;
type Input = SxValue<unknown> | ((theme: Theme) => SxValue<unknown> | null | undefined) | null | undefined;
type ExtractValue<T> = T extends (theme: Theme) => infer R ? ExtractValue<R> : T extends readonly (infer Item)[] ? NonNullable<Item> : T extends Readonly<Partial<Record<Breakpoint, unknown>>> ? NonNullable<T[keyof T]> : NonNullable<T>;
export declare function useBreakpointValue<const Values extends Record<string, Input>>(values: Values & {
    [Key in keyof Values]: Key extends Breakpoint ? never : Values[Key];
}): {
    [Key in keyof Values]: ExtractValue<Values[Key]> | undefined;
};
export declare function useBreakpointValue<const Value extends Input>(value: Value): ExtractValue<Value> | undefined;
export {};
