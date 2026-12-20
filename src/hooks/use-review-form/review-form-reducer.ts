export type ReviewFormStatus = 'editing' | 'submitting' | 'success' | 'error';

export interface ReviewFormState {
  status: ReviewFormStatus;
  rating: number;
  comment: string;
  error: string | null;
}

export type ReviewFormAction =
  | {type: 'SET_RATING'; payload: number}
  | {type: 'SET_COMMENT'; payload: string}
  | {type: 'SUBMIT'}
  | {type: 'SUBMIT_SUCCESS'}
  | {type: 'SUBMIT_ERROR'; payload: string}
  | {type: 'RESET'};

export const initialReviewFormState: ReviewFormState = {
  status: 'editing',
  rating: 0,
  comment: '',
  error: null,
};

export function reviewFormReducer(
  state: ReviewFormState,
  action: ReviewFormAction,
): ReviewFormState {
  switch (action.type) {
    case 'SET_RATING': {
      if (state.status !== 'editing') {
        return state;
      }
      return {...state, rating: action.payload};
    }
    case 'SET_COMMENT': {
      if (state.status !== 'editing') {
        return state;
      }
      return {...state, comment: action.payload};
    }
    case 'SUBMIT': {
      if (state.status !== 'editing') {
        return state;
      }
      return {...state, status: 'submitting', error: null};
    }
    case 'SUBMIT_SUCCESS': {
      if (state.status !== 'submitting') {
        return state;
      }
      return {...initialReviewFormState, status: 'success'};
    }
    case 'SUBMIT_ERROR': {
      if (state.status !== 'submitting') {
        return state;
      }
      return {...state, status: 'error', error: action.payload};
    }
    case 'RESET': {
      return initialReviewFormState;
    }
    default:
      return state;
  }
}
