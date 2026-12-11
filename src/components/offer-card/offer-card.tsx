import {Link} from 'react-router';
import type {OfferPreview} from '../../types';

interface OfferCardProps {
  offer: OfferPreview;
}

export function OfferCard({offer}: OfferCardProps) {
  const {id, title, type, price, previewImage, isFavorite, isPremium, rating} = offer;
  const roundedRating = Math.round(rating);

  return (
    <article className="place-card">
      {isPremium && (
        <span className="badge place-card__badge">Premium</span>
      )}
      <div className="place-card__image-wrapper">
        <Link to={`/offer/${id}`}>
          <img
            className="place-card__image"
            src={previewImage}
            width="260"
            height="200"
            alt={title}
          />
        </Link>
      </div>
      <button
        className={`bookmark place-card__bookmark ${isFavorite ? 'bookmark--active' : ''}`}
        type="button"
      >
        <svg width="20" height="20">
          <use href="#icon-bookmark" />
        </svg>
        <span className="visually-hidden">To bookmarks</span>
      </button>

      <div className="place-card__info">
        <div className="place-card__price">
          <b>&euro;{price}</b> / night
        </div>
        <div
          className="rating"
          style={{'--rating': `${String((roundedRating / 5) * 100)}%`} as React.CSSProperties}
        >
          <div className="rating__fill" />
        </div>
        <h2 className="place-card__title">
          <Link to={`/offer/${id}`}>{title}</Link>
        </h2>
        <p className="place-card__type">{type}</p>
      </div>
    </article>
  );
}
