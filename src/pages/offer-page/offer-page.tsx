import {useEffect, useMemo, useState, ViewTransition} from 'react';
import {useParams, Link} from 'react-router';
import {mockOffers} from '../../mocks/offers';
import {mockOffer} from '../../mocks/offer';
import {mockReviews} from '../../mocks/reviews';
import {getRatingWidth, pluralize} from '../../utils/utils';
import {ReviewList} from '../../components/review-list/review-list';
import {ReviewForm} from '../../components/review-form/review-form';
import {OfferCard} from '../../components/offer-card/offer-card';
import {useYandexMap} from '../../hooks/use-yandex-map/use-yandex-map';
import type {OfferPreview} from '../../types';

const checkIsAuth = () => true;

export function OfferPage() {
  const {id} = useParams();
  const offerExists = mockOffers.some((item) => item.id === id);
  const offer = mockOffer;
  const isAuth = checkIsAuth();

  const nearbyOffers = useMemo(
    () =>
      mockOffers
        .filter((item) => item.id !== offer.id && item.city.name === offer.city.name)
        .slice(0, 3),
    [offer.id, offer.city.name],
  );

  const offersForMap: OfferPreview[] = useMemo(
    () => [...nearbyOffers, {...offer, previewImage: ''}],
    [nearbyOffers, offer],
  );

  const [mapContainer, setMapContainer] = useState<HTMLDivElement | null>(null);
  const {error: mapError} = useYandexMap(
    mapContainer,
    offer.city.name,
    offersForMap,
    offer.id,
  );

  useEffect(() => {
    if (offerExists) {
      document.title = `Six Cities - ${offer.title}`;
    } else {
      document.title = 'Six Cities - 404';
    }
  }, [offerExists, offer.title]);

  if (!offerExists) {
    return (
      <div className="container" style={{textAlign: 'center', padding: '100px 0'}}>
        <h1>404 Not Found</h1>
        <p>Offer with id {id} not found</p>
        <Link to="/" className="button">Go to main page</Link>
      </div>
    );
  }

  const handleReviewSubmit = async (_data: {rating: number; comment: string}) => {
    await new Promise<void>((resolve) => {
      setTimeout(resolve, 500);
    });
  };

  return (
    <>
      <title>Six Cities - {offer.title}</title>

      <div className="container">
        <ul className="gallery" aria-label="Photos">
          {offer.images.slice(0, 6).map((image) => (
            <li key={image} className="gallery__item">
              <img className="gallery__image" src={image} width="800" height="600" alt="Apartment interior" />
            </li>
          ))}
        </ul>
      </div>

      <div className="container offer__layout">
        <ViewTransition name={`offer-${offer.id}`}>
          <div className="offer__head">
            {offer.isPremium && <span className="badge offer__badge">Premium</span>}
            <h1 className="offer__title">{offer.title}</h1>
            <div className="offer__rating">
              <div className="rating rating--large" aria-hidden="true">
                <span className="rating__fill" style={{'--rating': getRatingWidth(offer.rating)} as React.CSSProperties} />
              </div>
              <span className="offer__rating-value">
                <span className="visually-hidden">Rating </span>{offer.rating}
              </span>
            </div>
            <ul className="offer__features">
              <li className="offer__feature offer__feature--type">{offer.type}</li>
              <li className="offer__feature offer__feature--bedrooms">
                {offer.bedrooms} {pluralize(offer.bedrooms, 'Bedroom', 'Bedrooms')}
              </li>
              <li className="offer__feature offer__feature--adults">
                Max {offer.maxAdults} {pluralize(offer.maxAdults, 'adult', 'adults')}
              </li>
            </ul>
          </div>
        </ViewTransition>

        <aside className="offer__aside" aria-label="Booking">
          <div className="offer-summary">
            <p className="offer-summary__price"><b>&euro;{offer.price}</b> / night</p>
            <button className={`bookmark offer-summary__bookmark ${offer.isFavorite ? 'bookmark--active' : ''}`} type="button" aria-pressed={offer.isFavorite}>
              <svg aria-hidden="true"><use href="#icon-bookmark" /></svg>
              <span className="visually-hidden">{offer.isFavorite ? 'Remove from favorites' : 'Add to favorites'}</span>
            </button>
          </div>
        </aside>

        <div className="offer__details">
          <section className="offer__section" aria-labelledby="goods-title">
            <h2 className="offer__section-title" id="goods-title">What&rsquo;s inside</h2>
            <ul className="goods">
              {offer.goods.map((good) => (
                <li key={good} className="goods__item">{good}</li>
              ))}
            </ul>
          </section>

          <section className="offer__section" aria-labelledby="host-title">
            <h2 className="offer__section-title" id="host-title">Meet the host</h2>
            <div className={`host ${offer.host.isPro ? 'host--pro' : ''}`}>
              <div className="host__user">
                <div className="host__avatar-wrapper">
                  <img className="host__avatar" src={offer.host.avatarUrl} width="74" height="74" alt="" />
                  {offer.host.isPro && (
                    <svg className="host__pro-icon" aria-hidden="true"><use href="#icon-star" /></svg>
                  )}
                </div>
                <div>
                  <p className="host__name">{offer.host.name}</p>
                  {offer.host.isPro && <p className="host__status">Pro</p>}
                </div>
              </div>
              <div className="host__description">
                <p>{offer.description}</p>
              </div>
            </div>
          </section>

          <ReviewList reviews={mockReviews} />
          {isAuth && (
            <ReviewForm offerId={offer.id} onSubmit={handleReviewSubmit} />
          )}
        </div>
      </div>

      <section className="container offer__map" aria-label="Map of places nearby">
        {mapError ? (
          <div className="map-error">{mapError}</div>
        ) : (
          <div className="map" ref={setMapContainer} />
        )}
      </section>

      <section className="container near-places" aria-labelledby="near-title">
        <h2 className="near-places__title" id="near-title">Other places in the neighbourhood</h2>
        <div className="places-grid near-places__list">
          {nearbyOffers.map((nearby) => (
            <OfferCard key={nearby.id} offer={nearby} />
          ))}
        </div>
      </section>
    </>
  );
}
