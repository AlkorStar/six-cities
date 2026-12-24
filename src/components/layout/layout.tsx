import {Outlet} from 'react-router';
import {Header} from '../header/header';
import {Footer} from '../footer/footer';
import {Sprite} from '../sprite/sprite';
import {useOnlineStatus} from '../../hooks/use-online-status/use-online-status';

export function Layout() {
  const isOnline = useOnlineStatus();

  return (
    <div className="page">
      <Sprite />
      {!isOnline && (
        <div className="offline-bar" role="status">
          <svg className="offline-bar__icon" aria-hidden="true">
            <use href="#icon-alert" />
          </svg>
          <span>No connection. Some actions are unavailable.</span>
        </div>
      )}
      <Header />
      <main className="page__main">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
