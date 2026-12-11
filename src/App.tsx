import { Link } from 'react-router';
import { OfferCard } from './components/offer-card/offer-card';
import { mockOffers } from './mocks/offers';

const CITIES = ['Paris', 'Cologne', 'Brussels', 'Amsterdam', 'Hamburg', 'Dusseldorf'];

function App() {
  const offers = mockOffers;
  const currentCity = 'Paris'; // Пока захардкодим, на этапе 6 перенесем в Redux

  return (
    <>
      <h1 className="visually-hidden">Cities</h1>
      
      {/* Список городов */}
      <nav className="cities" aria-label="Cities">
        <div className="container">
          <ul className="cities__list">
            {CITIES.map((city) => (
              <li key={city}>
                <Link 
                  className={`cities__link ${city === currentCity ? 'cities__link--active' : ''}`} 
                  to="/"
                  aria-current={city === currentCity ? 'page' : undefined}
                >
                  {city}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <div className="container places-layout">
        {/* Заглушка карты (потом заменим на Яндекс.Карты) */}
        <section className="places-layout__map" aria-label="Map">
          <div className="map">
            <span className="map__note">Здесь - Яндекс Карты</span>
          </div>
        </section>

        {/* Список предложений */}
        <section className="places places-layout__list">
          <div className="places__head">
            <h2 className="places__title">{offers.length} places to stay in {currentCity}</h2>
            <div className="places__tools">
              <label className="search">
                <span className="visually-hidden">Search by title</span>
                <svg className="search__icon" aria-hidden="true"><use href="#icon-search"></use></svg>
                <input className="field search__input" type="search" placeholder="Search by title" />
              </label>
              <div className="sort">
                <span className="sort__caption">Sort by</span>
                <button className="sort__current" type="button" aria-haspopup="listbox" aria-expanded="false">
                  <span>Popular</span>
                  <svg className="sort__arrow" aria-hidden="true"><use href="#icon-arrow"></use></svg>
                </button>
              </div>
            </div>
          </div>

          <div className="places-grid">
            {offers.map((offer) => (
              <OfferCard key={offer.id} offer={offer} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

export default App;