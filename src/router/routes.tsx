import {createBrowserRouter, Navigate, Outlet} from 'react-router';
import App from '../App';
import {LoginPage} from '../pages/login-page/login-page';
import {FavoritesPage} from '../pages/favorites-page/favorites-page';
import {OfferPage} from '../pages/offer-page/offer-page';
import {NotFoundPage} from '../pages/not-found-page/not-found-page';

// Имитация проверки авторизации (на этапе 7 доработаю)
const checkIsAuth = () => false;

function PrivateRoute() {
  const isAuth = checkIsAuth(); // Заглушка
  return isAuth ? <Outlet /> : <Navigate to="/login" replace />;
}

export const routes = [
  {path: '/', element: <App />},
  {path: '/login', element: <LoginPage />},
  {
    path: '/favorites',
    element: <PrivateRoute />,
    children: [{path: '', element: <FavoritesPage />}],
  },
  {path: '/offer/:id', element: <OfferPage />},
  {path: '*', element: <NotFoundPage />},
];

export const router = createBrowserRouter(routes);
