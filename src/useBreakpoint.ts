import { useMemo, useSyncExternalStore } from 'react';
import { useTheme } from '@mui/material/styles';
import type { Breakpoint } from '@mui/material/styles';

export function useBreakpoint(): Breakpoint {
  const { breakpoints } = useTheme();
  const { subscribe, getSnapshot, getServerSnapshot } = useMemo(() => {
    const { keys, values } = breakpoints;
    const [smallest, ...larger] = [...keys].sort((a, b) => values[a] - values[b]);
    if (smallest === undefined) throw new Error('useBreakpoint requires at least one breakpoint in the MUI theme.');
    const queries =
      typeof window === 'undefined' || !window.matchMedia
        ? []
        : larger
            .reverse()
            .map((key) => ({ key, query: window.matchMedia(breakpoints.up(key).replace(/^@media\s*/, '')) }));

    const subscribe = (onChange: () => void) => {
      for (const { query } of queries) query.addEventListener('change', onChange);
      return () => {
        for (const { query } of queries) query.removeEventListener('change', onChange);
      };
    };

    return {
      subscribe,
      getSnapshot: () => queries.find(({ query }) => query.matches)?.key ?? smallest,
      getServerSnapshot: () => smallest,
    };
  }, [breakpoints]);

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
