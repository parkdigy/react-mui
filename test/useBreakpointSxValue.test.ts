import { useTheme } from '@mui/material';
import type { Theme } from '@mui/material';
import type { SystemCssProperties } from '@mui/system';
import { useBreakpoint } from '../src/useBreakpoint';
import { useBreakpointSxValue } from '../src/useBreakpointSxValue';

jest.mock('@mui/material', () => ({ useTheme: jest.fn() }));
jest.mock('../src/useBreakpoint', () => ({ useBreakpoint: jest.fn() }));

declare module '@mui/material/styles' {
  interface BreakpointOverrides {
    xxs: true;
    xxl: true;
  }
}

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;

const theme = {
  breakpoints: {
    keys: ['xxl', 'md', 'xxs', 'lg', 'xs', 'xl', 'sm'],
    values: { xxs: 0, xs: 360, sm: 600, md: 900, lg: 1200, xl: 1536, xxl: 1920 },
  },
  palette: { primary: { main: '#123456' } },
} as Theme;

beforeEach(() => jest.mocked(useTheme).mockReturnValue(theme));

test('현재 breakpoint부터 작은 breakpoint 방향으로 첫 번째 값을 찾는다', () => {
  const value = { xxs: 'base', sm: 'compact', md: null, lg: undefined, xxl: 'wide' } as const;

  jest.mocked(useBreakpoint).mockReturnValue('lg');
  const selected = useBreakpointSxValue(value);
  expect<Equal<typeof selected, 'base' | 'compact' | 'wide' | undefined>>(true).toBe(true);
  expect(selected).toBe('compact');

  jest.mocked(useBreakpoint).mockReturnValue('xxl');
  expect(useBreakpointSxValue(value)).toBe('wide');

  jest.mocked(useBreakpoint).mockReturnValue('xxs');
  expect(useBreakpointSxValue({ sm: 'compact' })).toBeUndefined();
});

test('배열 인덱스를 실제 breakpoint 너비 순서대로 해석한다', () => {
  jest.mocked(useBreakpoint).mockReturnValue('lg');
  const selected = useBreakpointSxValue([1, null, 0, undefined, null] as const);
  expect<Equal<typeof selected, 0 | 1 | undefined>>(true).toBe(true);
  expect(selected).toBe(0);

  const tokens = useBreakpointSxValue(['base', 'compact'] as const);
  expect<Equal<typeof tokens, 'base' | 'compact' | undefined>>(true).toBe(true);
  expect(tokens).toBe('compact');
  expect(useBreakpointSxValue([])).toBeUndefined();
});

test('테마 함수를 평가하고 일반 값과 빈 값도 처리한다', () => {
  function useColor(value: SystemCssProperties<Theme>['color']) {
    return useBreakpointSxValue(value);
  }

  jest.mocked(useBreakpoint).mockReturnValue('sm');

  expect(useColor((currentTheme) => ({ xs: currentTheme.palette.primary.main }))).toBe('#123456');
  expect(useBreakpointSxValue(0)).toBe(0);
  expect(useBreakpointSxValue('')).toBe('');
  expect(useBreakpointSxValue(null)).toBeUndefined();
  expect(useBreakpointSxValue(undefined)).toBeUndefined();
});
