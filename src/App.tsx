import {OfferCard} from './components/offer-card/offer-card';
import {mockOffers} from './mocks/offers';
import {Link} from 'react-router';

function App() {
  const offers = mockOffers;

  return (
    <>
      <h1 className="visually-hidden">Cities</h1>
      <div className="tabs" style={{margin: '20px 0'}}>
        <Link className="button button--ghost" to="/">
          Paris
        </Link>
      </div>

      <div className="cities">
        <div className="cities__places-container" style={{display: 'flex', gap: '20px', marginTop: '20px'}}>
          <section className="cities__places" style={{flex: 1}}>
            <b className="places__found">{offers.length} places to stay in Paris</b>
            <div className="places-grid" style={{marginTop: '16px'}}>
              {offers.map((offer) => (
                <OfferCard key={offer.id} offer={offer} />
              ))}
            </div>
          </section>
          <div className="cities__right-section" style={{flex: 1}}>
            <section className="map" />
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
