import {Outlet} from 'react-router';
import {Header} from '../header/header';
import {Footer} from '../footer/footer';
import {Sprite} from '../sprite/sprite';

export function Layout() {
  return (
    <div className="page">
      <Sprite />
      <Header />
      <main className="page__main">
        <Outlet /> {/* Здесь будут отображаться страницы */}
      </main>
      <Footer />
    </div>
  );
}
