import {createBrowserRouter, Navigate, Outlet} from 'react-router';
import {Layout} from '../components/layout/layout'; // <-- Добавили импорт Layout
import App from '../App';
import {LoginPage} from '../pages/login-page/login-page';
import {FavoritesPage} from '../pages/favorites-page/favorites-page';
import {OfferPage} from '../pages/offer-page/offer-page';
import {NotFoundPage} from '../pages/not-found-page/not-found-page';

// Имитация проверки авторизации (на этапе 7 доработаю)
const checkIsAuth = () => false;

function PrivateRoute() {
  const isAuth = checkIsAuth();
  return isAuth ? <Outlet /> : <Navigate to="/login" replace />;
}

export const routes = [
  {
    path: '/',
    element: <Layout />, // теперь это корень
    children: [
      // Все страницы становятся детьми Layout
      {path: '/', element: <App />},
      {path: '/login', element: <LoginPage />},
      {
        path: '/favorites',
        element: <PrivateRoute />,
        children: [{path: '', element: <FavoritesPage />}],
      },
      {path: '/offer/:id', element: <OfferPage />},
      {path: '*', element: <NotFoundPage />},
    ],
  },
];

export const router = createBrowserRouter(routes);
