import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {RouterProvider} from 'react-router';
import {router} from './router/routes';


// Импортируем общие стили и стили всех страниц
import './styles/main.css';
import './styles/pages/main.css';
import './styles/pages/main-empty.css';
import './styles/pages/login.css';
import './styles/pages/offer.css';
import './styles/pages/favorites.css';
import './styles/pages/not-found.css';
import './styles/pages/states.css';


const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Root element not found');
}
createRoot(rootElement).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
