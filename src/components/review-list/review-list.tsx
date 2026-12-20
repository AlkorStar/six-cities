import type {Review} from '../../types';
import {formatReviewDate} from '../../utils/utils';

const MAX_REVIEWS = 10;

interface ReviewListProps {
  reviews: Review[];
}

export function ReviewList({reviews}: ReviewListProps) {
  const sorted = [...reviews].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
  const visible = sorted.slice(0, MAX_REVIEWS);

  return (
    <section className="offer__section reviews" aria-labelledby="reviews-title">
      <h2 className="offer__section-title" id="reviews-title">
        Reviews &middot; <span className="reviews__amount">{reviews.length}</span>
      </h2>
      <ul className="reviews__list">
        {visible.map((review) => {
          const roundedRating = Math.round(review.rating);
          const ratingWidth = `${((roundedRating / 5) * 100).toFixed(0)}%`;
          const ratingLabel = `Rating ${String(roundedRating)} of 5`;

          return (
            <li key={review.id} className="review">
              <img className="review__avatar" src={review.user.avatarUrl} width="54" height="54" alt="" />
              <div className="review__body">
                <div className="review__head">
                  <p className="review__name">{review.user.name}</p>
                  <time className="review__date" dateTime={review.date}>
                    {formatReviewDate(review.date)}
                  </time>
                </div>
                <div className="rating" aria-label={ratingLabel}>
                  <span className="rating__fill" style={{'--rating': ratingWidth} as React.CSSProperties} />
                </div>
                <p className="review__text">{review.comment}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
