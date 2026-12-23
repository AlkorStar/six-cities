import {Link} from 'react-router';
import {useAppDispatch, useAppSelector} from '../../store/hooks';
import {selectAuthInfo, selectOffers} from '../../store/selectors';
import {logout} from '../../store/api-actions';

export function Header() {
  const dispatch = useAppDispatch();
  const authInfo = useAppSelector(selectAuthInfo);
  const offers = useAppSelector(selectOffers);

  const favoritesCount = offers.filter((offer) => offer.isFavorite).length;

  const handleLogout = () => {
    void dispatch(logout());
  };

  return (
    <header className="header">
      <div className="container header__inner">
        <Link className="logo" to="/" aria-label="Шесть городов - на главную">
          <img className="logo__mark" src="/img/logo.svg" width="32" height="32" alt="" />
          <span className="logo__text">six<span>cities</span></span>
        </Link>
        <nav className="user-nav" aria-label="Пользователь">
          {authInfo ? (
            <>
              <Link className="user-nav__link" to="/favorites">
                <img className="user-nav__avatar" src={authInfo.avatarUrl} width="32" height="32" alt="" />
                <span className="user-nav__email">{authInfo.email}</span>
                <span className="user-nav__count" aria-label={`В избранном: ${String(favoritesCount)}`}>
                  {favoritesCount}
                </span>
              </Link>
              <button
                className="user-nav__link user-nav__link--signout"
                type="button"
                onClick={handleLogout}
              >
                <span className="user-nav__label">Sign out</span>
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M8 4H4v12h4M12 6l4 4-4 4M16 10H8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </>
          ) : (
            <Link className="user-nav__link" to="/login">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M12 4h4v12h-4M8 6l-4 4 4 4M4 10h8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Sign in
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
