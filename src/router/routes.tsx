import {Activity} from 'react';
import {createBrowserRouter, Navigate, Outlet, useLocation} from 'react-router';
import {Layout} from '../components/layout/layout';
import App from '../App';
import {LoginPage} from '../pages/login-page/login-page';
import {FavoritesPage} from '../pages/favorites-page/favorites-page';
import {OfferPage} from '../pages/offer-page/offer-page';
import {NotFoundPage} from '../pages/not-found-page/not-found-page';
import {useAppSelector} from '../store/hooks';
import {selectIsAuth} from '../store/selectors';

function MainRoute() {
  const location = useLocation();
  const isVisible = location.pathname === '/';
  return (
    <Activity mode={isVisible ? 'visible' : 'hidden'}>
      <App />
    </Activity>
  );
}

function PrivateRoute() {
  const isAuth = useAppSelector(selectIsAuth);
  return isAuth ? <Outlet /> : <Navigate to="/login" replace />;
}

export const routes = [
  {
    path: '/',
    element: <Layout />,
    children: [
      {path: '/', element: <MainRoute />},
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
