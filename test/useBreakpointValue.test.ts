import { useTheme } from '@mui/material';
import type { Theme } from '@mui/material';
import { useBreakpoint } from '../src/useBreakpoint';
import { useBreakpointValue } from '../src/useBreakpointValue';

jest.mock('@mui/material', () => ({ useTheme: jest.fn() }));
jest.mock('../src/useBreakpoint', () => ({ useBreakpoint: jest.fn() }));

type Equal<A, B> = (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2 ? true : false;

test('불리언, 객체, 배열과 날짜를 breakpoint 값으로 반환한다', () => {
  const theme = {
    breakpoints: { keys: ['xs', 'sm', 'md'], values: { xs: 0, sm: 600, md: 900 } },
  } as Theme;
  jest.mocked(useTheme).mockReturnValue(theme);
  jest.mocked(useBreakpoint).mockReturnValue('md');
  const date = new Date('2026-01-01');
  const result = useBreakpointValue({
    enabled: { xs: true, md: false },
    options: { xs: { label: 'small' }, md: { label: 'large' } },
    items: { xs: [1, 2] as const },
    date: { xs: date },
  });

  expect<Equal<typeof result.enabled, boolean | undefined>>(true).toBe(true);
  expect<Equal<typeof result.options, { readonly label: 'small' } | { readonly label: 'large' } | undefined>>(
    true
  ).toBe(true);
  expect(result).toEqual({ enabled: false, options: { label: 'large' }, items: [1, 2], date });
});
