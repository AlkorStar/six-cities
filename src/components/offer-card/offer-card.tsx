import {Link} from 'react-router';
import type {OfferPreview} from '../../types';

interface OfferCardProps {
  offer: OfferPreview;
}

export function OfferCard({offer}: OfferCardProps) {
  const {id, title, type, price, previewImage, isFavorite, isPremium, rating} = offer;
  const roundedRating = Math.round(rating);
  const ratingWidth = `${((roundedRating / 5) * 100).toFixed(0)}%`;

  return (
    <article className="place-card">
      <div className="place-card__image-wrapper">
        <Link to={`/offer/${id}`}>
          <img className="place-card__image" src={previewImage} width="400" height="300" alt={title} />
        </Link>
        {isPremium && <span className="badge place-card__badge">Premium</span>}
        <button className={`bookmark place-card__bookmark ${isFavorite ? 'bookmark--active' : ''}`} type="button" aria-pressed={isFavorite}>
          <svg aria-hidden="true"><use href="#icon-bookmark" /></svg>
          <span className="visually-hidden">{isFavorite ? 'Remove from favorites' : 'Add to favorites'}</span>
        </button>
      </div>
      <div className="place-card__info">
        <p className="place-card__price"><b>&euro;{price}</b> / night</p>
        <div className="rating" aria-label={`Rating ${String(roundedRating)} of 5`}>
          <span className="rating__fill" style={{'--rating': ratingWidth} as React.CSSProperties} />
        </div>
        <h3 className="place-card__title">
          <Link to={`/offer/${id}`}>{title}</Link>
        </h3>
        <p className="place-card__type">{type}</p>
      </div>
    </article>
  );
}
