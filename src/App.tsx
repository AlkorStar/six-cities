import {useEffect, useMemo, useRef, useState} from 'react';
import {ViewTransition, useDeferredValue} from 'react';
import {Link} from 'react-router';
import {useAppDispatch, useAppSelector} from './store/hooks';
import {OfferCard} from './components/offer-card/offer-card';
import {DELAY, CITIES, PAGE_SIZE} from './constants';
import {useDebouncedValue} from './hooks/use-debounced-value/use-debounced-value';
import {useMediaQuery} from './hooks/use-media-query/use-media-query';
import {useYandexMap} from './hooks/use-yandex-map/use-yandex-map';
import {useOutsideClick} from './hooks/use-outside-click/use-outside-click';
import {useKeydown} from './hooks/use-keydown/use-keydown';
import {useUrlState} from './hooks/use-url-state/use-url-state';
import {changeCity} from './store/slices/city-slice';
import {fetchOffers} from './store/api-actions';
import {selectCity, selectOffers} from './store/selectors';
import {sortOffers, SortType, SORT_OPTIONS} from './store/sorting';
import {usePagedList} from './hooks/use-paged-list/use-paged-list';
import {useScrollRestoration} from './hooks/use-scroll-restoration/use-scroll-restoration';
import {useRecentlyViewed} from './hooks/use-recently-viewed/use-recently-viewed';

const MOBILE_QUERY = '(max-width: 767px)';

function App() {
  const dispatch = useAppDispatch();
  const city = useAppSelector(selectCity);
  const offers = useAppSelector(selectOffers);

  const [activeOfferId, setActiveOfferId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [mapContainer, setMapContainer] = useState<HTMLDivElement | null>(null);
  const [sortOpen, setSortOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(0);

  const sortRef = useRef<HTMLDivElement | null>(null);

  const isMobile = useMediaQuery(MOBILE_QUERY);

  const [sortType, setSortType] = useUrlState<SortType>(
    'sort',
    SortType.Popular,
    (raw) => SORT_OPTIONS.find((opt) => opt.value === raw)?.value ?? SortType.Popular,
  );

  const [searchQuery, setSearchQuery] = useUrlState('q', '', (raw) => raw ?? '');

  const debouncedQuery = useDebouncedValue(searchQuery, DELAY);

  useEffect(() => {
    void dispatch(fetchOffers());
  }, [dispatch]);

  useEffect(() => {
    document.title = `Six Cities - ${city}`;
  }, [city]);

  useOutsideClick(sortRef, () => {
    setSortOpen(false);
  }, sortOpen);
  useKeydown('Escape', () => {
    setSortOpen(false);
  }, sortOpen);
  useKeydown('ArrowDown', () => {
    setFocusedIndex((idx) => (idx + 1) % SORT_OPTIONS.length);
  }, sortOpen);
  useKeydown('ArrowUp', () => {
    setFocusedIndex((idx) => (idx - 1 + SORT_OPTIONS.length) % SORT_OPTIONS.length);
  }, sortOpen);
  useKeydown('Enter', () => {
    const option = SORT_OPTIONS[focusedIndex];
    setSortType(option.value);
    setSortOpen(false);
  }, sortOpen);

  const deferredCity = useDeferredValue(city);

  const filteredOffers = useMemo(() => {
    const byCity = offers.filter((offer) => offer.city.name === deferredCity);
    const byQuery = byCity.filter((offer) =>
      offer.title.toLowerCase().includes(debouncedQuery.toLowerCase()),
    );
    return sortOffers(byQuery, sortType);
  }, [offers, deferredCity, debouncedQuery, sortType]);

  const resetKey = `${city}-${sortType}-${debouncedQuery}`;
  const {visibleItems, hasMore, sentinelRef} = usePagedList(
    filteredOffers,
    PAGE_SIZE,
    resetKey,
  );

  const [recentlyViewed] = useRecentlyViewed();

  useScrollRestoration('main');

  const {error: mapError} = useYandexMap(mapContainer, city, filteredOffers, activeOfferId);

  const handleOfferHover = (id: string | null) => {
    setActiveOfferId(id);
  };

  const handleCityClick = (nextCity: string) => {
    dispatch(changeCity(nextCity));
    setActiveOfferId(null);
  };

  const handleSortSelect = (nextSort: SortType) => {
    setSortType(nextSort);
    setSortOpen(false);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value, {replace: true});
  };

  return (
    <>
      <title>Six Cities - {city}</title>

      <h1 className="visually-hidden">Cities</h1>
      <nav className="cities" aria-label="Cities">
        <div className="container">
          <ul className="cities__list">
            {CITIES.map((cityName) => (
              <li key={cityName}>
                <Link
                  className={`cities__link ${cityName === city ? 'cities__link--active' : ''}`}
                  to="/"
                  aria-current={cityName === city ? 'page' : undefined}
                  onClick={() => {
                    handleCityClick(cityName);
                  }}
                >
                  {cityName}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {filteredOffers.length === 0 ? (
        <div className="container places-layout places-layout--empty">
          <section className="places places-layout__list">
            <div className="empty places__empty">
              <img className="empty__image" src="/img/no-places.svg" width="160" height="160" alt="" />
              <h2 className="empty__title">No places to stay available</h2>
              <p className="empty__text">
                We could not find any property available at the moment in {city}
              </p>
            </div>
          </section>
          <div className="places-layout__map" aria-hidden="true">
            <div className="map-placeholder">
              <img className="map-placeholder__image" src="/img/map-placeholder.svg" width="400" height="400" alt="" />
            </div>
          </div>
        </div>
      ) : (
        <div className="container places-layout">
          {isMobile && (
            <div className="view-switch" role="radiogroup" aria-label="View">
              <input
                className="view-switch__input"
                type="radio"
                name="view"
                id="view-list"
                checked={viewMode === 'list'}
                onChange={() => {
                  setViewMode('list');
                }}
              />
              <label className="view-switch__label" htmlFor="view-list">List</label>
              <input
                className="view-switch__input"
                type="radio"
                name="view"
                id="view-map"
                checked={viewMode === 'map'}
                onChange={() => {
                  setViewMode('map');
                }}
              />
              <label className="view-switch__label" htmlFor="view-map">Map</label>
            </div>
          )}

          {(!isMobile || viewMode === 'map') && (
            <section className="places-layout__map" aria-label="Map">
              {mapError ? (
                <div className="map-error">{mapError}</div>
              ) : (
                <div className="map" ref={setMapContainer} />
              )}
            </section>
          )}

          {(!isMobile || viewMode === 'list') && (
            <section className="places places-layout__list">
              <div className="places__head">
                <h2 className="places__title">
                  {filteredOffers.length} places to stay in {city}
                </h2>
                <div className="places__tools">
                  <label className="search">
                    <span className="visually-hidden">Search by title</span>
                    <svg className="search__icon" aria-hidden="true">
                      <use href="#icon-search" />
                    </svg>
                    <input
                      className="field search__input"
                      type="search"
                      placeholder="Search by title"
                      value={searchQuery}
                      onChange={(evt) => {
                        handleSearchChange(evt.target.value);
                      }}
                    />
                  </label>
                  <div className={`sort ${sortOpen ? 'sort--opened' : ''}`} ref={sortRef}>
                    <span className="sort__caption">Sort by</span>
                    <button
                      className="sort__current"
                      type="button"
                      aria-haspopup="listbox"
                      aria-expanded={sortOpen}
                      onClick={() => {
                        setSortOpen((open) => !open);
                      }}
                    >
                      <span>{SORT_OPTIONS.find((opt) => opt.value === sortType)?.label ?? 'Popular'}</span>
                      <svg className="sort__arrow" aria-hidden="true">
                        <use href="#icon-arrow" />
                      </svg>
                    </button>
                    <ul className="sort__list" role="listbox">
                      {SORT_OPTIONS.map((opt, index) => (
                        <li
                          key={opt.value}
                          role="option"
                          aria-selected={opt.value === sortType}
                          className={index === focusedIndex ? 'sort__option--focused' : ''}
                        >
                          <button
                            type="button"
                            className={`sort__option ${opt.value === sortType ? 'sort__option--active' : ''}`}
                            onClick={() => {
                              handleSortSelect(opt.value);
                            }}
                          >
                            {opt.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <ViewTransition>
                <div className="places-grid">
                  {visibleItems.map((offer) => (
                    <OfferCard
                      key={offer.id}
                      offer={offer}
                      isActive={offer.id === activeOfferId}
                      onHover={handleOfferHover}
                    />
                  ))}
                </div>
              </ViewTransition>
              {hasMore && (
                <div ref={sentinelRef} className="places__more">
                  Загрузка…
                </div>
              )}
              {recentlyViewed.length > 0 && (
                <section className="recent" aria-labelledby="recent-title">
                  <h2 className="recent__title" id="recent-title">Recently viewed</h2>
                  <div className="recent__list">
                    {recentlyViewed.map((offer) => (
                      <OfferCard key={offer.id} offer={offer} />
                    ))}
                  </div>
                </section>
              )}
            </section>
          )}
        </div>
      )}
    </>
  );
}

export default App;
