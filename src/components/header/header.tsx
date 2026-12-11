import {Link} from 'react-router';

export function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <Link className="logo" to="/" aria-label="Шесть городов - на главную">
          <img className="logo__mark" src="/img/logo.svg" width="32" height="32" alt="" />
          <span className="logo__text">six<span>cities</span></span>
        </Link>
        <nav className="user-nav" aria-label="Пользователь">
          <Link className="user-nav__link" to="/login">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M12 4h4v12h-4M8 6l-4 4 4 4M4 10h8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Sign in
          </Link>
        </nav>
      </div>
    </header>
  );
}
