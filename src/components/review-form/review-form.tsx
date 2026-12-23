import {useActionState, useState} from 'react';
import {useFormStatus} from 'react-dom';

const MIN_COMMENT_LENGTH = 50;
const MAX_COMMENT_LENGTH = 300;

interface ReviewFormProps {
  offerId: string;
  onSubmit: (data: {rating: number; comment: string}) => Promise<void>;
}

interface FormState {
  error: string | null;
}

function SubmitButton({disabled}: {disabled: boolean}) {
  const {pending} = useFormStatus();
  return (
    <button
      className="button review-form__submit"
      type="submit"
      disabled={disabled || pending}
    >
      {pending ? 'Sending...' : 'Submit'}
    </button>
  );
}

export function ReviewForm({offerId, onSubmit}: ReviewFormProps) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');

  const [state, submitAction] = useActionState<FormState, FormData>(
    async (_prevState, formData) => {
      const rawRating = formData.get('rating');
      const nextRating = typeof rawRating === 'string' ? Number(rawRating) : 0;

      const rawComment = formData.get('comment');
      const nextComment = typeof rawComment === 'string' ? rawComment : '';

      try {
        await onSubmit({rating: nextRating, comment: nextComment.trim()});
        setRating(0);
        setComment('');
        return {error: null};
      } catch {
        return {error: 'Could not submit review. Try again'};
      }
    },
    {error: null},
  );

  const trimmedLength = comment.trim().length;
  const isValid =
    rating >= 1 &&
    rating <= 5 &&
    trimmedLength >= MIN_COMMENT_LENGTH &&
    trimmedLength <= MAX_COMMENT_LENGTH;

  return (
    <form className="review-form" action={submitAction}>
      <h3 className="review-form__title">Your review</h3>
      <fieldset className="review-form__body">
        <fieldset className="rating-input">
          <legend className="rating-input__legend">Your rating</legend>
          <div className="rating-input__stars">
            {[1, 2, 3, 4, 5].map((value) => (
              <label key={value} className="rating-input__star">
                <input
                  className="rating-input__control"
                  type="radio"
                  name="rating"
                  value={value}
                  checked={rating === value}
                  onChange={() => {
                    setRating(value);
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
          name="comment"
          rows={5}
          minLength={MIN_COMMENT_LENGTH}
          maxLength={MAX_COMMENT_LENGTH}
          aria-describedby="review-hint"
          placeholder="Tell how was your stay, what you like and what can be improved"
          value={comment}
          onChange={(evt) => {
            setComment(evt.target.value);
          }}
        />
        <div className="review-form__footer">
          <p className="review-form__hint" id="review-hint">
            To submit review please make sure to set rating and describe your stay with at least{' '}
            <b>{MIN_COMMENT_LENGTH} characters</b>.
          </p>
          <SubmitButton disabled={!isValid} />
        </div>
        {state.error && <p className="form-error">{state.error}</p>}
      </fieldset>
    </form>
  );
}
