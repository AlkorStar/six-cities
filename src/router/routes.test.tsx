import {describe, it, expect, afterEach} from 'vitest';
import {render, screen, cleanup} from '@testing-library/react';
import {createMemoryRouter, RouterProvider} from 'react-router';
import {Provider} from 'react-redux';
import {configureStore} from '@reduxjs/toolkit';
import {routes} from './routes';
import {cityReducer} from '../store/slices/city-slice';
import {offersReducer} from '../store/slices/offers-slice';
import {userReducer} from '../store/slices/user-slice';
import {favoritesReducer} from '../store/slices/favorites-slice';

afterEach(() => {
  cleanup();
});

const makeStore = () =>
  configureStore({
    reducer: {
      city: cityReducer,
      offers: offersReducer,
      user: userReducer,
      favorites: favoritesReducer,
    },
  });

describe('Маршрутизация', () => {
  it('отрисовывает главную страницу по пути /', () => {
    const router = createMemoryRouter(routes, {initialEntries: ['/']});
    render(
      <Provider store={makeStore()}>
        <RouterProvider router={router} />
      </Provider>,
    );
    expect(screen.getByText(/No places to stay available/i)).toBeInTheDocument();
  });

  it('отрисовывает страницу входа по пути /login', () => {
    const router = createMemoryRouter(routes, {initialEntries: ['/login']});
    render(
      <Provider store={makeStore()}>
        <RouterProvider router={router} />
      </Provider>,
    );
    expect(screen.getByRole('heading', {name: /sign in/i})).toBeInTheDocument();
  });

  it('отрисовывает страницу 404 для неизвестного адреса', () => {
    const router = createMemoryRouter(routes, {initialEntries: ['/unknown-page']});
    render(
      <Provider store={makeStore()}>
        <RouterProvider router={router} />
      </Provider>,
    );
    expect(screen.getByRole('heading', {name: /404/i})).toBeInTheDocument();
  });

  it('приватный маршрут перенаправляет на /login', () => {
    const router = createMemoryRouter(routes, {initialEntries: ['/favorites']});
    render(
      <Provider store={makeStore()}>
        <RouterProvider router={router} />
      </Provider>,
    );
    expect(screen.getByRole('heading', {name: /sign in/i})).toBeInTheDocument();
  });
});
