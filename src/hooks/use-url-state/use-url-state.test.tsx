import {describe, it, expect, afterEach} from 'vitest';
import {renderHook, act, cleanup} from '@testing-library/react';
import {createMemoryRouter, RouterProvider} from 'react-router';
import type {ReactNode} from 'react';
import {useUrlState} from './use-url-state';

function Wrapper({children, initialEntries}: {children: ReactNode; initialEntries: string[]}) {
  const router = createMemoryRouter(
    [{path: '*', element: <>{children}</>}],
    {initialEntries},
  );
  return <RouterProvider router={router} />;
}

afterEach(() => {
  cleanup();
});

describe('useUrlState', () => {
  it('читает значение из URL', () => {
    const {result} = renderHook(
      () => useUrlState('sort', 'popular', (raw) => raw ?? 'popular'),
      {
        wrapper: ({children}) => (
          <Wrapper initialEntries={['/?sort=price-asc']}>{children}</Wrapper>
        ),
      },
    );
    expect(result.current[0]).toBe('price-asc');
  });

  it('возвращает defaultValue, если параметра нет', () => {
    const {result} = renderHook(
      () => useUrlState('sort', 'popular', (raw) => raw ?? 'popular'),
      {
        wrapper: ({children}) => <Wrapper initialEntries={['/']}>{children}</Wrapper>,
      },
    );
    expect(result.current[0]).toBe('popular');
  });

  it('возвращает defaultValue, если parse вернул defaultValue для некорректного значения', () => {
    const {result} = renderHook(
      () =>
        useUrlState('sort', 'popular', (raw) =>
          raw === 'price-asc' || raw === 'price-desc' ? raw : 'popular',
        ),
      {
        wrapper: ({children}) => (
          <Wrapper initialEntries={['/?sort=abc']}>{children}</Wrapper>
        ),
      },
    );
    expect(result.current[0]).toBe('popular');
  });

  it('записывает значение в URL', () => {
    const {result} = renderHook(
      () => useUrlState('sort', 'popular', (raw) => raw ?? 'popular'),
      {
        wrapper: ({children}) => <Wrapper initialEntries={['/']}>{children}</Wrapper>,
      },
    );

    act(() => {
      result.current[1]('price-asc');
    });

    expect(result.current[0]).toBe('price-asc');
  });
});
