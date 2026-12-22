import {useEffect, useMemo, useState} from 'react';
import {Link} from 'react-router';
import {OfferCard} from './components/offer-card/offer-card';
import {mockOffers} from './mocks/offers';
import {DELAY, CITIES, DEFAULT_CITY} from './constants';
import {useDebouncedValue} from './hooks/use-debounced-value/use-debounced-value';
import {useMediaQuery} from './hooks/use-media-query/use-media-query';
import {useYandexMap} from './hooks/use-yandex-map/use-yandex-map';

const MOBILE_QUERY = '(max-width: 767px)';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeOfferId, setActiveOfferId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [mapContainer, setMapContainer] = useState<HTMLDivElement | null>(null);
  const isMobile = useMediaQuery(MOBILE_QUERY);
  const debouncedQuery = useDebouncedValue(searchQuery, DELAY);

  useEffect(() => {
    document.title = `Six Cities - ${DEFAULT_CITY}`;
  }, []);

  const filteredOffers = useMemo(
    () =>
      mockOffers.filter((offer) =>
        offer.title.toLowerCase().includes(debouncedQuery.toLowerCase()),
      ),
    [debouncedQuery],
  );

  const cityOffers = useMemo(
    () => filteredOffers.filter((offer) => offer.city.name === DEFAULT_CITY),
    [filteredOffers],
  );

  const {error: mapError} = useYandexMap(mapContainer, DEFAULT_CITY, cityOffers, activeOfferId);

  const handleOfferHover = (id: string | null) => {
    setActiveOfferId(id);
  };

  return (
    <>
      <title>Six Cities - {DEFAULT_CITY}</title>

      <h1 className="visually-hidden">Cities</h1>
      <nav className="cities" aria-label="Cities">
        <div className="container">
          <ul className="cities__list">
            {CITIES.map((city) => (
              <li key={city}>
                <Link
                  className={`cities__link ${city === DEFAULT_CITY ? 'cities__link--active' : ''}`}
                  to="/"
                  aria-current={city === DEFAULT_CITY ? 'page' : undefined}
                >
                  {city}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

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
                {filteredOffers.length} places to stay in {DEFAULT_CITY}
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
                      setSearchQuery(evt.target.value);
                    }}
                  />
                </label>
                <div className="sort">
                  <span className="sort__caption">Sort by</span>
                  <button
                    className="sort__current"
                    type="button"
                    aria-haspopup="listbox"
                    aria-expanded="false"
                  >
                    <span>Popular</span>
                    <svg className="sort__arrow" aria-hidden="true">
                      <use href="#icon-arrow" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <div className="places-grid">
              {filteredOffers.map((offer) => (
                <OfferCard
                  key={offer.id}
                  offer={offer}
                  isActive={offer.id === activeOfferId}
                  onHover={handleOfferHover}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  );
}

export default App;
