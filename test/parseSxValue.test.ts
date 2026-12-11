import type { AllSystemCSSProperties, ResponsiveStyleValue, SystemCssProperties } from '@mui/system';
import type { Theme } from '@mui/material/styles';
import { parseSxValue } from '../src';

type Color = 'primary' | 'secondary' | 'error';
type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;

const colors: Record<Color, string> = {
  primary: '#1976d2',
  secondary: '#9c27b0',
  error: '#d32f2f',
};
const theme = { selectedColor: 'primary' } as Theme & { selectedColor: Color };

test.each<Color>(['primary', 'secondary', 'error'])('변환 콜백이 %s의 유니언 타입을 유지한다', (color) => {
  const value = parseSxValue('color', color, (item) => {
    expect<Equal<typeof item, Color>>(true).toBe(true);
    return colors[item];
  });

  expect<Equal<typeof value, ResponsiveStyleValue<AllSystemCSSProperties['color']> | null>>(true).toBe(true);
  expect(value).toBe(colors[color]);
});

test('반응형 객체와 배열의 각 값에서 입력 타입을 추론한다', () => {
  const object = parseSxValue('color', { xs: 'primary', md: 'secondary', lg: 'error', xl: null }, (item) => {
    expect<Equal<typeof item, Color>>(true).toBe(true);
    return colors[item];
  });
  const array = parseSxValue('color', ['primary', null, 'error'], (item) => {
    expect<Equal<typeof item, 'primary' | 'error'>>(true).toBe(true);
    return colors[item];
  });

  expect(object).toEqual({ xs: colors.primary, md: colors.secondary, lg: colors.error, xl: null });
  expect(array).toEqual([colors.primary, null, colors.error]);
});

test('테마 함수의 반환값에서 입력 타입을 추론하고 지정한 테마를 전달한다', () => {
  const value = parseSxValue(
    theme,
    'color',
    (currentTheme) => ({ xs: currentTheme.selectedColor }),
    (item) => {
      expect<Equal<typeof item, Color>>(true).toBe(true);
      return colors[item];
    }
  );
  const literal = parseSxValue(theme, 'color', () => 'primary', (item) => {
    expect<Equal<typeof item, 'primary'>>(true).toBe(true);
    return colors[item];
  });

  expect(value).toEqual({ xs: colors.primary });
  expect(literal).toBe(colors.primary);
});

test('CSS 속성으로 지정한 타입과 명시적인 유니언을 지원한다', () => {
  const sx: SystemCssProperties<typeof theme> = { p: () => 2 };
  const padding = parseSxValue(theme, 'p', sx.p, (item) => item);
  const display = parseSxValue<'display', Color>('display', { xs: 'primary' }, (item) => {
    expect<Equal<typeof item, Color>>(true).toBe(true);
    return item === 'primary' ? 'block' : 'none';
  });

  expect(padding).toBe(2);
  expect(display).toEqual({ xs: 'block' });
});

test('null과 undefined는 콜백을 호출하지 않고 유지한다', () => {
  const callback = jest.fn(() => colors.primary);

  expect(parseSxValue('color', null, callback)).toBeNull();
  expect(parseSxValue('color', undefined, callback)).toBeUndefined();
  expect(parseSxValue('color', [null, undefined], callback)).toEqual([null, undefined]);
  expect(callback).not.toHaveBeenCalled();
});

test('콜백 반환값은 지정한 CSS 속성 타입을 따라야 한다', () => {
  type Callback = Parameters<typeof parseSxValue<Theme, 'color', Color>>[3];

  expect<Equal<ReturnType<Callback>, AllSystemCSSProperties['color']>>(true).toBe(true);
});
