import {useParams, Link} from 'react-router';
import {mockOffers} from '../../mocks/offers';
import {mockOffer} from '../../mocks/offer';
import {getRatingWidth, pluralize} from '../../utils/utils';

export function OfferPage() {
  const {id} = useParams();

  // Ищем предложение по ID. Если не нашли - показываем 404.
  // Пока у нас только один полный мок (mockOffer с id '1'),
  // поэтому ищем по массиву mockOffers для проверки существования.
  const offerExists = mockOffers.some((item) => item.id === id);

  if (!offerExists) {
    return (
      <div className="page">
        <main className="page__main">
          <div className="container" style={{textAlign: 'center', padding: '100px 0'}}>
            <h1>404 Not Found</h1>
            <p>Offer with id {id} not found</p>
            <Link to="/" style={{color: '#4481c3'}}>Go to main page</Link>
          </div>
        </main>
      </div>
    );
  }

  // используем mockOffer (он у нас с id '1')
  const offer = mockOffer;

  return (
    <>
      <title>Six Cities - {offer.title}</title>
      <div className="page">
        {/* ... ваш старый код для шапки, если он тут был ... */}
        <main className="page__main page__main--offer">
          <section className="offer">
            <div className="offer__gallery-container container">
              <div className="offer__gallery">
                {offer.images.map((image) => (
                  <div key={image} className="offer__image-wrapper">
                    <img className="offer__image" src={image} alt="Apartment interior" />
                  </div>
                ))}
              </div>
            </div>
            <div className="offer__container container">
              <div className="offer__wrapper">
                {offer.isPremium && (
                  <div className="offer__mark">
                    <span>Premium</span>
                  </div>
                )}
                <div className="offer__name-wrapper">
                  <h1 className="offer__name">{offer.title}</h1>
                  <button className="offer__bookmark-button button" type="button">
                    <svg className="offer__bookmark-icon" width="31" height="33">
                      <use xlinkHref="#icon-bookmark" />
                    </svg>
                    <span className="visually-hidden">To bookmarks</span>
                  </button>
                </div>
                <div className="offer__rating rating">
                  <div className="offer__stars rating__stars">
                    <span style={{width: getRatingWidth(offer.rating)}} />
                    <span className="visually-hidden">Rating</span>
                  </div>
                  <span className="offer__rating-value rating__value">{offer.rating}</span>
                </div>
                <ul className="offer__features">
                  <li className="offer__feature offer__feature--entire">{offer.type}</li>
                  <li className="offer__feature offer__feature--bedrooms">
                    {offer.bedrooms} {pluralize(offer.bedrooms, 'Bedroom', 'Bedrooms')}
                  </li>
                  <li className="offer__feature offer__feature--adults">
                    Max {offer.maxAdults} {pluralize(offer.maxAdults, 'adult', 'adults')}
                  </li>
                </ul>
                <div className="offer__price">
                  <b className="offer__price-value">&euro;{offer.price}</b>
                  <span className="offer__price-text">&nbsp;night</span>
                </div>
                <div className="offer__inside">
                  <h2 className="offer__inside-title">What&apos;s inside</h2>
                  <ul className="offer__inside-list">
                    {offer.goods.map((good) => (
                      <li key={good} className="offer__inside-item">{good}</li>
                    ))}
                  </ul>
                </div>
                <div className="offer__host">
                  <h2 className="offer__host-title">Meet the host</h2>
                  <div className="offer__host-user user">
                    <div className="offer__avatar-wrapper offer__avatar-wrapper--pro user__avatar-wrapper">
                      <img className="offer__avatar user__avatar" src={offer.host.avatarUrl} width="74" height="74" alt="Host avatar" />
                    </div>
                    <span className="offer__user-name">{offer.host.name}</span>
                    {offer.host.isPro && <span className="offer__user-status">Pro</span>}
                  </div>
                  <div className="offer__description">
                    <p className="offer__text">{offer.description}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
