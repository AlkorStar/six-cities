import {useState} from 'react';

const MIN_COMMENT_LENGTH = 50;
const MAX_COMMENT_LENGTH = 300;

interface ReviewFormProps {
  offerId: string;
  onSubmit: (data: {rating: number; comment: string}) => Promise<void>;
}

export function ReviewForm({offerId, onSubmit}: ReviewFormProps) {
  const [rating, setRating] = useState<number>(0);
  const [comment, setComment] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const trimmedLength = comment.trim().length;
  const isValid =
    rating >= 1 && rating <= 5 && trimmedLength >= MIN_COMMENT_LENGTH && trimmedLength <= MAX_COMMENT_LENGTH;

  const handleRatingChange = (value: number) => {
    setRating(value);
  };

  const handleCommentChange = (value: string) => {
    setComment(value);
  };

  const handleSubmit = async (evt: React.SyntheticEvent) => {
    evt.preventDefault();
    if (!isValid || isSubmitting) {
      return;
    }
    setIsSubmitting(true);
    setError(null);
    try {
      await onSubmit({rating, comment: comment.trim()});
      setRating(0);
      setComment('');
    } catch {
      setError('Could not submit review. Try again');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      className="review-form" onSubmit={(evt) => {
        void handleSubmit(evt);
      }} aria-busy={isSubmitting}
    >
      <h3 className="review-form__title">Your review</h3>
      <fieldset className="review-form__body" disabled={isSubmitting}>
        <fieldset className="rating-input">
          <legend className="rating-input__legend">Your rating</legend>
          <div className="rating-input__stars">
            {[1, 2, 3, 4, 5].map((value) => (
              <label key={value} className="rating-input__star">
                <input
                  className="rating-input__control"
                  type="radio"
                  name={`rating-${offerId}`}
                  value={value}
                  checked={rating === value}
                  onChange={() => {
                    handleRatingChange(value);
                  }}
                />
                <svg aria-hidden="true"><use href="#icon-star" /></svg>
                <span className="visually-hidden">{value}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <label className="visually-hidden" htmlFor={`review-text-${offerId}`}>Review text</label>
        <textarea
          className="field review-form__textarea"
          id={`review-text-${offerId}`}
          name="review"
          rows={5}
          minLength={MIN_COMMENT_LENGTH}
          maxLength={MAX_COMMENT_LENGTH}
          aria-describedby="review-hint"
          placeholder="Tell how was your stay, what you like and what can be improved"
          value={comment}
          onChange={(evt) => {
            handleCommentChange(evt.target.value);
          }}
        />
        <div className="review-form__footer">
          <p className="review-form__hint" id="review-hint">
            To submit review please make sure to set rating and describe your stay with at least{' '}
            <b>{MIN_COMMENT_LENGTH} characters</b>.
          </p>
          <button
            className="button review-form__submit"
            type="submit"
            disabled={!isValid || isSubmitting}
          >
            {isSubmitting ? 'Sending...' : 'Submit'}
          </button>
        </div>
        {error && <p className="form-error">{error}</p>}
      </fieldset>
    </form>
  );
}
