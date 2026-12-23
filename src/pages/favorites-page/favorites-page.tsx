import {useEffect, useMemo} from 'react';
import {Link} from 'react-router';
import {useAppDispatch, useAppSelector} from '../../store/hooks';
import {selectFavorites, selectIsAuth} from '../../store/selectors';
import {fetchFavorites} from '../../store/api-actions';
import {OfferCard} from '../../components/offer-card/offer-card';
import type {OfferPreview} from '../../types';

export function FavoritesPage() {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector(selectFavorites);
  const isAuth = useAppSelector(selectIsAuth);

  useEffect(() => {
    document.title = 'Six Cities - Favorites';
  }, []);

  useEffect(() => {
    if (isAuth) {
      void dispatch(fetchFavorites());
    }
  }, [dispatch, isAuth]);

  const grouped = useMemo(() => {
    const map = new Map<string, OfferPreview[]>();
    favorites.forEach((offer) => {
      const city = offer.city.name;
      const list = map.get(city);
      if (list) {
        list.push(offer);
      } else {
        map.set(city, [offer]);
      }
    });
    return Array.from(map.entries());
  }, [favorites]);

  if (!isAuth) {
    return null;
  }

  if (favorites.length === 0) {
    return (
      <div className="container favorites favorites--empty">
        <h1 className="visually-hidden">Favorites (empty)</h1>
        <section className="empty favorites__empty" aria-labelledby="favorites-empty-title">
          <img className="empty__image" src="/img/nothing-saved.svg" width="160" height="160" alt="" />
          <h2 className="empty__title" id="favorites-empty-title">Nothing yet saved</h2>
          <p className="empty__text">Save properties to narrow down search or plan your future trips</p>
          <Link className="button favorites__find" to="/">Find a place</Link>
        </section>
      </div>
    );
  }

  return (
    <div className="container favorites">
      <h1 className="favorites__title">Saved listing</h1>
      <ul className="favorites__list">
        {grouped.map(([city, offers]) => (
          <li key={city} className="favorites__group">
            <section className="favorites__city" aria-labelledby={`fav-${city}`}>
              <h2 className="favorites__city-title" id={`fav-${city}`}>
                <Link className="favorites__city-link" to="/">
                  <svg className="favorites__city-icon" aria-hidden="true">
                    <use href="#icon-pin" />
                  </svg>
                  {city}
                </Link>
              </h2>
              <div className="favorites__places">
                {offers.map((offer) => (
                  <OfferCard key={offer.id} offer={offer} />
                ))}
              </div>
            </section>
          </li>
        ))}
      </ul>
    </div>
  );
}
