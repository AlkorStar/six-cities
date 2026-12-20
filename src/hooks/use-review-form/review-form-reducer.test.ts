import {describe, it, expect} from 'vitest';
import {
  initialReviewFormState,
  reviewFormReducer,
  type ReviewFormState,
} from './review-form-reducer';

describe('reviewFormReducer', () => {
  it('SET_RATING обновляет оценку в статусе editing', () => {
    const next = reviewFormReducer(initialReviewFormState, {type: 'SET_RATING', payload: 5});
    expect(next.rating).toBe(5);
  });

  it('SET_RATING игнорируется в статусе submitting', () => {
    const state: ReviewFormState = {...initialReviewFormState, status: 'submitting'};
    const next = reviewFormReducer(state, {type: 'SET_RATING', payload: 5});
    expect(next).toBe(state);
  });

  it('SET_COMMENT обновляет комментарий', () => {
    const next = reviewFormReducer(initialReviewFormState, {type: 'SET_COMMENT', payload: 'text'});
    expect(next.comment).toBe('text');
  });

  it('SUBMIT переводит в submitting', () => {
    const next = reviewFormReducer(initialReviewFormState, {type: 'SUBMIT'});
    expect(next.status).toBe('submitting');
    expect(next.error).toBeNull();
  });

  it('SUBMIT игнорируется, если не editing', () => {
    const state: ReviewFormState = {...initialReviewFormState, status: 'submitting'};
    const next = reviewFormReducer(state, {type: 'SUBMIT'});
    expect(next).toBe(state);
  });

  it('SUBMIT_SUCCESS сбрасывает форму и ставит success', () => {
    const state: ReviewFormState = {
      ...initialReviewFormState,
      status: 'submitting',
      rating: 5,
      comment: 'text',
    };
    const next = reviewFormReducer(state, {type: 'SUBMIT_SUCCESS'});
    expect(next.status).toBe('success');
    expect(next.rating).toBe(0);
    expect(next.comment).toBe('');
  });

  it('SUBMIT_SUCCESS игнорируется, если не submitting', () => {
    const next = reviewFormReducer(initialReviewFormState, {type: 'SUBMIT_SUCCESS'});
    expect(next).toBe(initialReviewFormState);
  });

  it('SUBMIT_ERROR ставит error и сохраняет данные', () => {
    const state: ReviewFormState = {
      ...initialReviewFormState,
      status: 'submitting',
      rating: 5,
      comment: 'text',
    };
    const next = reviewFormReducer(state, {type: 'SUBMIT_ERROR', payload: 'fail'});
    expect(next.status).toBe('error');
    expect(next.error).toBe('fail');
    expect(next.rating).toBe(5);
    expect(next.comment).toBe('text');
  });

  it('RESET сбрасывает в initial', () => {
    const state: ReviewFormState = {...initialReviewFormState, rating: 5, comment: 'text'};
    const next = reviewFormReducer(state, {type: 'RESET'});
    expect(next).toEqual(initialReviewFormState);
  });
});
