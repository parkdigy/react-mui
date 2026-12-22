# @pdg/react-mui

Typescript React MUI Helper Module

## 설치
```
npm install -D @pdg/react-mui
```

## 추가 패키지 설치
```
npm install -D @mui/material
```

## `useBreakpoint`

MUI의 기본 스타일 엔진을 사용하는 경우 `@emotion/react`와 `@emotion/styled`도 설치합니다.

`useBreakpoint()`는 현재 화면에 적용되는 MUI 테마의 breakpoint 키를 반환합니다. 예를 들어 기본 테마에서 화면 너비가 1200px이면 `lg`를 반환하고, breakpoint 경계를 넘으면 값이 갱신됩니다. 서버 렌더링에서는 테마의 가장 작은 breakpoint를 사용합니다.

`xxs`, `xxl`처럼 키를 추가하려면 MUI 테마의 `breakpoints.values`에 너비를 지정하고, TypeScript에서는 `BreakpointOverrides`에 키를 등록합니다.

```ts
import { createTheme } from '@mui/material/styles';

declare module '@mui/material/styles' {
  interface BreakpointOverrides {
    xxs: true;
    xxl: true;
  }
}

const theme = createTheme({
  breakpoints: { values: { xxs: 0, xs: 360, sm: 600, md: 900, lg: 1200, xl: 1536, xxl: 1920 } },
});
```

## `useParseSxValue`

`useParseSxValue()`는 현재 MUI 테마를 사용하는 스타일 값 변환 함수를 반환합니다. 컴포넌트에서 훅을 호출한 뒤, 속성 이름과 값, 변환 콜백을 전달합니다.

```ts
const parse = useParseSxValue();
const color = parse('color', (theme) => ({ xs: theme.palette.primary.main }), (value) => value);
```

## `useBreakpointSxValue`

`useBreakpointSxValue({ xs: 8, md: 16 })`은 현재 breakpoint가 `sm`이면 `8`, `md` 이상이면 `16`을 반환합니다. 반응형 배열은 테마의 breakpoint 너비 순서대로 해석하며, `null`과 `undefined`는 건너뜁니다. 현재 breakpoint 이하에 지정된 값이 없으면 `undefined`를 반환합니다.

여러 속성은 `useBreakpointSxValue({ color: initColor, width: initWidth })`로 한 번에 계산할 수 있습니다.

## `useBreakpointValue`

`useBreakpointValue`는 반응형 값으로 불리언, 객체, 배열 등 임의의 값을 사용할 수 있습니다. 예를 들어 `useBreakpointValue({ xs: { columns: 1 }, md: { columns: 3 } })`은 현재 화면에 적용되는 객체를 반환합니다. 여러 값을 한 번에 처리할 때는 `useBreakpointValue({ visible: { xs: true }, options: { md: { columns: 3 } } })`처럼 전달합니다.
