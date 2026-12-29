import {describe, it, expect, beforeEach, afterEach} from 'vitest';
import {renderHook, act, waitFor} from '@testing-library/react';
import {Provider} from 'react-redux';
import {configureStore} from '@reduxjs/toolkit';
import {MemoryRouter} from 'react-router';
import type {ReactNode} from 'react';
import MockAdapter from 'axios-mock-adapter';
import {api} from '../../services/api';
import {useOptimisticFavorite} from './use-optimistic-favorite';
import {cityReducer} from '../../store/slices/city-slice';
import {offersReducer} from '../../store/slices/offers-slice';
import {userReducer} from '../../store/slices/user-slice';
import {favoritesReducer} from '../../store/slices/favorites-slice';

const mock = new MockAdapter(api);

const makeStore = (isAuth = true) =>
  configureStore({
    reducer: {
      city: cityReducer,
      offers: offersReducer,
      user: userReducer,
      favorites: favoritesReducer,
    },
    preloadedState: {
      user: {
        authInfo: isAuth
          ? {email: 'test@example.com', token: 'token', name: 'Test', avatarUrl: '/img/avatars/user-1.svg', isPro: false}
          : null,
      },
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({thunk: {extraArgument: api}}),
  });

const wrapper =
  (isAuth = true) =>
    ({children}: {children: ReactNode}) => (
      <Provider store={makeStore(isAuth)}>
        <MemoryRouter>{children}</MemoryRouter>
      </Provider>
    );

beforeEach(() => {
  mock.reset();
});

afterEach(() => {
  mock.reset();
});

describe('useOptimisticFavorite', () => {
  it('успех: иконка меняется сразу, запрос уходит', async () => {
    mock.onPost('/favorite/1/1').reply(201);

    const {result} = renderHook(() => useOptimisticFavorite('1', false), {
      wrapper: wrapper(true),
    });

    act(() => {
      result.current.toggle();
    });

    expect(result.current.isFavorite).toBe(true);

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    expect(result.current.error).toBeNull();
  });

  it('ошибка: иконка откатывается', async () => {
    mock.onPost('/favorite/1/1').reply(500);

    const {result} = renderHook(() => useOptimisticFavorite('1', false), {
      wrapper: wrapper(true),
    });

    act(() => {
      result.current.toggle();
    });
    expect(result.current.isFavorite).toBe(true);

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });
    expect(result.current.isFavorite).toBe(false);
    expect(result.current.error).toBeTruthy();
  });

  it('409: не ошибка, иконка остаётся', async () => {
    mock.onPost('/favorite/1/1').reply(409);

    const {result} = renderHook(() => useOptimisticFavorite('1', false), {
      wrapper: wrapper(true),
    });

    act(() => {
      result.current.toggle();
    });

    expect(result.current.isFavorite).toBe(true);

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    expect(result.current.error).toBeNull();
  });

  it('неавторизованный: редирект на /login без запроса', () => {
    const {result} = renderHook(() => useOptimisticFavorite('1', false), {
      wrapper: wrapper(false),
    });

    act(() => {
      result.current.toggle();
    });

    expect(result.current.isFavorite).toBe(false);
    expect(mock.history.post).toHaveLength(0);
  });

  it('404: не ошибка, иконка остаётся', async () => {
    mock.onPost('/favorite/1/1').reply(404);

    const {result} = renderHook(() => useOptimisticFavorite('1', false), {
      wrapper: wrapper(true),
    });

    act(() => {
      result.current.toggle();
    });

    expect(result.current.isFavorite).toBe(true);

    await waitFor(() => {
      expect(result.current.isPending).toBe(false);
    });

    expect(result.current.error).toBeNull();
  });
});
