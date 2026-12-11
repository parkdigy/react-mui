import { useSyncExternalStore } from 'react';
import { useTheme } from '@mui/material/styles';
import type { Breakpoint, Theme } from '@mui/material/styles';
import { useBreakpoint } from '../src/useBreakpoint';

jest.mock('react', () => ({
  ...jest.requireActual('react'),
  useMemo: (create: () => unknown) => create(),
  useSyncExternalStore: jest.fn(),
}));
jest.mock('@mui/material/styles', () => ({ useTheme: jest.fn() }));

declare module '@mui/material/styles' {
  interface BreakpointOverrides {
    xxs: true;
    xxl: true;
  }
}

const values = { xxs: 0, xs: 360, sm: 600, md: 900, lg: 1200, xl: 1536, xxl: 1920 };
const useStore = jest.mocked(useSyncExternalStore);

beforeEach(() => {
  jest.mocked(useTheme).mockReturnValue({
    breakpoints: {
      keys: ['xs', 'sm', 'md', 'lg', 'xl'],
      values,
      up: (key: Breakpoint) => `@media (min-width:${values[key]}px)`,
    },
  } as Theme);
  useStore.mockImplementation((_subscribe, getSnapshot) => getSnapshot());
});

afterEach(() => {
  Reflect.deleteProperty(globalThis, 'window');
  jest.clearAllMocks();
});

function mockViewport(initialWidth: number) {
  let width = initialWidth;
  const queries = new Map<string, EventTarget>();
  Object.defineProperty(globalThis, 'window', {
    configurable: true,
    value: {
      matchMedia: jest.fn((query: string) => {
        const minWidth = Number(query.match(/^\(min-width:(\d+)px\)$/)?.[1]);
        const events = new EventTarget();
        queries.set(query, events);
        return Object.defineProperty(events, 'matches', { get: () => width >= minWidth });
      }),
    },
  });

  return {
    queries,
    setWidth: (nextWidth: number) => {
      width = nextWidth;
    },
  };
}

test('일치하는 가장 큰 breakpoint를 선택하고 경계를 넘을 때 갱신한다', () => {
  const { queries, setWidth } = mockViewport(1199);
  expect(useBreakpoint()).toBe('md');
  const [subscribe, getSnapshot] = useStore.mock.calls[0]!;
  const onChange = jest.fn();
  const unsubscribe = subscribe(onChange);
  const lgQuery = queries.get('(min-width:1200px)')!;

  setWidth(1200);
  lgQuery.dispatchEvent(new Event('change'));
  expect(onChange).toHaveBeenCalledTimes(1);
  expect(getSnapshot()).toBe('lg');

  unsubscribe();
  setWidth(599);
  lgQuery.dispatchEvent(new Event('change'));
  expect(onChange).toHaveBeenCalledTimes(1);
  expect(getSnapshot()).toBe('xs');
});

test('xxl과 xxs의 키 순서가 섞여 있어도 화면 너비에 맞는 breakpoint를 반환한다', () => {
  const theme = useTheme();
  jest.mocked(useTheme).mockReturnValue({
    ...theme,
    breakpoints: { ...theme.breakpoints, keys: ['xxl', 'xxs', ...theme.breakpoints.keys] },
  });
  const { setWidth } = mockViewport(359);
  const breakpoint = useBreakpoint();
  expect(breakpoint).toBe('xxs' satisfies typeof breakpoint);
  const [, getSnapshot] = useStore.mock.calls[0]!;

  setWidth(360);
  expect(getSnapshot()).toBe('xs');
  setWidth(1919);
  expect(getSnapshot()).toBe('xl');
  setWidth(1920);
  expect(getSnapshot()).toBe('xxl' satisfies typeof breakpoint);
});

test('서버 렌더링은 테마의 가장 작은 breakpoint를 반환한다', () => {
  const theme = useTheme();
  jest.mocked(useTheme).mockReturnValue({ ...theme, breakpoints: { ...theme.breakpoints, keys: ['xxl', 'xxs'] } });
  useStore.mockImplementation((_subscribe, getSnapshot, getServerSnapshot = getSnapshot) => getServerSnapshot());

  expect(useBreakpoint()).toBe('xxs');
});
