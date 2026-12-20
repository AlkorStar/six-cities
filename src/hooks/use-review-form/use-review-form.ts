import {useCallback, useReducer} from 'react';
import {usePersistentState} from '../use-persistent-state/use-persistent-state';
import {
  initialReviewFormState,
  reviewFormReducer,
  type ReviewFormState,
} from './review-form-reducer';

interface DraftState {
  rating: number;
  comment: string;
}

const isDraftState = (value: unknown): value is DraftState => {
  if (typeof value !== 'object' || value === null) {
    return false;
  }
  if (!('rating' in value) || !('comment' in value)) {
    return false;
  }
  return typeof value.rating === 'number' && typeof value.comment === 'string';
};

const MIN_COMMENT_LENGTH = 50;
const MAX_COMMENT_LENGTH = 300;

interface UseReviewFormResult {
  state: ReviewFormState;
  setRating: (rating: number) => void;
  setComment: (comment: string) => void;
  submit: (onSubmit: (data: DraftState) => Promise<void>) => Promise<void>;
  reset: () => void;
}

export function useReviewForm(offerId: string): UseReviewFormResult {
  const [draft, setDraft] = usePersistentState<DraftState>(
    `draft-${offerId}`,
    {rating: 0, comment: ''},
    isDraftState,
  );

  const [state, dispatch] = useReducer(
    reviewFormReducer,
    {rating: draft.rating, comment: draft.comment},
    (init) => ({...initialReviewFormState, ...init}),
  );

  const setRating = useCallback(
    (rating: number) => {
      dispatch({type: 'SET_RATING', payload: rating});
      setDraft((prev) => ({...prev, rating}));
    },
    [setDraft],
  );

  const setComment = useCallback(
    (comment: string) => {
      dispatch({type: 'SET_COMMENT', payload: comment});
      setDraft((prev) => ({...prev, comment}));
    },
    [setDraft],
  );

  const submit = useCallback(
    async (onSubmit: (data: DraftState) => Promise<void>) => {
      const trimmed = state.comment.trim();
      const isValid =
        state.rating >= 1 &&
        state.rating <= 5 &&
        trimmed.length >= MIN_COMMENT_LENGTH &&
        trimmed.length <= MAX_COMMENT_LENGTH;

      if (!isValid || state.status === 'submitting') {
        return;
      }

      dispatch({type: 'SUBMIT'});
      try {
        await onSubmit({rating: state.rating, comment: trimmed});
        dispatch({type: 'SUBMIT_SUCCESS'});
        setDraft({rating: 0, comment: ''});
      } catch {
        dispatch({type: 'SUBMIT_ERROR', payload: 'Could not submit review. Try again'});
      }
    },
    [state.comment, state.rating, state.status, setDraft],
  );

  const reset = useCallback(() => {
    dispatch({type: 'RESET'});
    setDraft({rating: 0, comment: ''});
  }, [setDraft]);

  return {state, setRating, setComment, submit, reset};
}
