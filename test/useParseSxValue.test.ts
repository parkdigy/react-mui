import { useTheme } from '@mui/material';
import type { Theme } from '@mui/material';
import type { AllSystemCSSProperties, SystemCssProperties } from '@mui/system';
import { useParseSxValue } from '../src/useParseSxValue';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useCallback: (callback: unknown) => callback,
}));
jest.mock('@mui/material', () => ({ useTheme: jest.fn() }));

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;
type Color = 'primary' | 'secondary' | 'error';

const colors: Record<Color, string> = { primary: '#1976d2', secondary: '#9c27b0', error: '#d32f2f' };

test('현재 테마를 자동으로 전달하고 반응형 값과 콜백 타입을 유지한다', () => {
  const theme = { palette: { primary: { main: '#123456' } } } as Theme;
  jest.mocked(useTheme).mockReturnValue(theme);
  const parse = useParseSxValue();

  const result = parse(
    'color',
    (currentTheme) => {
      expect<Equal<typeof currentTheme, Theme>>(true).toBe(true);
      expect(currentTheme).toBe(theme);
      return { xs: 'primary', md: 'secondary', lg: null };
    },
    (value) => {
      expect<Equal<typeof value, 'primary' | 'secondary'>>(true).toBe(true);
      return value === 'primary' ? theme.palette.primary.main : '#654321';
    }
  );

  expect<Equal<typeof result, SystemCssProperties<Theme>['color']>>(true).toBe(true);
  expect(result).toEqual({ xs: '#123456', md: '#654321', lg: null });

  const literal = parse(
    'color',
    () => 'primary',
    (value) => {
      expect<Equal<typeof value, 'primary'>>(true).toBe(true);
      return colors[value];
    }
  );
  expect(literal).toBe(colors.primary);
});

test('훅이 읽은 테마가 바뀌면 새 테마를 사용한다', () => {
  const firstTheme = { palette: { primary: { main: '#123456' } } } as Theme;
  const nextTheme = { palette: { primary: { main: '#654321' } } } as Theme;
  const resolveColor = (theme: Theme) => theme.palette.primary.main;

  jest.mocked(useTheme).mockReturnValue(firstTheme);
  expect(useParseSxValue()('color', resolveColor, (value) => value)).toBe('#123456');

  jest.mocked(useTheme).mockReturnValue(nextTheme);
  expect(useParseSxValue()('color', resolveColor, (value) => value)).toBe('#654321');
});

test.each<Color>(['primary', 'secondary', 'error'])('변환 콜백이 %s의 유니언 타입을 유지한다', (color) => {
  const parse = useParseSxValue();
  const result = parse('color', color, (item) => {
    expect<Equal<typeof item, Color>>(true).toBe(true);
    return colors[item];
  });

  expect(result).toBe(colors[color]);
});

test('반응형 객체와 배열의 각 값에서 입력 타입을 추론한다', () => {
  const parse = useParseSxValue();
  const object = parse('color', { xs: 'primary', md: 'secondary', lg: 'error', xl: null }, (item) => {
    expect<Equal<typeof item, Color>>(true).toBe(true);
    return colors[item];
  });
  const array = parse('color', ['primary', null, 'error'], (item) => {
    expect<Equal<typeof item, 'primary' | 'error'>>(true).toBe(true);
    return colors[item];
  });

  expect(object).toEqual({ xs: colors.primary, md: colors.secondary, lg: colors.error, xl: null });
  expect(array).toEqual([colors.primary, null, colors.error]);
});

test('CSS 속성으로 지정한 타입과 명시적인 유니언을 지원한다', () => {
  const parse = useParseSxValue();
  const sx: SystemCssProperties<Theme> = { p: () => 2 };
  const padding = parse('p', sx.p, (item) => item);
  const display = parse<'display', Color>('display', { xs: 'primary' }, (item) => {
    expect<Equal<typeof item, Color>>(true).toBe(true);
    return item === 'primary' ? 'block' : 'none';
  });

  expect(padding).toBe(2);
  expect(display).toEqual({ xs: 'block' });
});

test('null과 undefined는 콜백을 호출하지 않고 유지한다', () => {
  const parse = useParseSxValue();
  const callback = jest.fn(() => colors.primary);

  expect(parse('color', null, callback)).toBeNull();
  expect(parse('color', undefined, callback)).toBeUndefined();
  expect(parse('color', [null, undefined], callback)).toEqual([null, undefined]);
  expect(callback).not.toHaveBeenCalled();
});

test('콜백 반환값은 지정한 CSS 속성 타입을 따라야 한다', () => {
  const parse = useParseSxValue();
  type Callback = Parameters<typeof parse<'color', Color>>[2];

  expect<Equal<ReturnType<Callback>, AllSystemCSSProperties['color']>>(true).toBe(true);
});
