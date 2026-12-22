import {describe, it, expect, afterEach} from 'vitest';
import {render, screen, cleanup} from '@testing-library/react';
import {createMemoryRouter, RouterProvider} from 'react-router';
import {Provider} from 'react-redux';
import {routes} from './routes';
import {store} from '../store';

afterEach(() => {
  cleanup();
});

describe('Маршрутизация', () => {
  it('отрисовывает главную страницу по пути /', () => {
    const router = createMemoryRouter(routes, {initialEntries: ['/']});
    render(
      <Provider store={store}>
        <RouterProvider router={router} />
      </Provider>,
    );
    expect(screen.getByText(/places to stay in Paris/i)).toBeInTheDocument();
  });

  it('отрисовывает страницу входа по пути /login', () => {
    const router = createMemoryRouter(routes, {initialEntries: ['/login']});
    render(
      <Provider store={store}>
        <RouterProvider router={router} />
      </Provider>,
    );
    expect(screen.getByRole('heading', {name: /sign in/i})).toBeInTheDocument();
  });

  it('отрисовывает страницу 404 для неизвестного адреса', () => {
    const router = createMemoryRouter(routes, {initialEntries: ['/unknown-page']});
    render(
      <Provider store={store}>
        <RouterProvider router={router} />
      </Provider>,
    );
    expect(screen.getByRole('heading', {name: /404/i})).toBeInTheDocument();
  });

  it('приватный маршрут перенаправляет на /login', () => {
    const router = createMemoryRouter(routes, {initialEntries: ['/favorites']});
    render(
      <Provider store={store}>
        <RouterProvider router={router} />
      </Provider>,
    );
    expect(screen.getByRole('heading', {name: /sign in/i})).toBeInTheDocument();
  });
});
