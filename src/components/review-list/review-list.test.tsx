import {describe, it, expect, afterEach} from 'vitest';
import {render, screen, cleanup} from '@testing-library/react';
import {ReviewList} from './review-list';
import type {Review} from '../../types';

afterEach(() => {
  cleanup();
});

const makeReview = (id: string, date: string, comment = 'text'): Review => ({
  id,
  date,
  user: {name: `User ${id}`, avatarUrl: '/img/avatars/user-1.svg', isPro: false},
  comment,
  rating: 4,
});

describe('ReviewList', () => {
  it('показывает число всех отзывов в заголовке', () => {
    const reviews = [makeReview('1', '2019-04-24'), makeReview('2', '2019-04-12')];
    render(<ReviewList reviews={reviews} />);
    expect(screen.getByText('2')).toBeInTheDocument();
  });

  it('показывает не больше 10 отзывов', () => {
    const reviews = Array.from({length: 15}, (_, i) =>
      makeReview(String(i), `2019-04-${String(i + 1).padStart(2, '0')}`),
    );
    render(<ReviewList reviews={reviews} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(10);
  });

  it('сортирует отзывы по дате (новые сверху)', () => {
    const reviews = [
      makeReview('old', '2019-01-01', 'old comment'),
      makeReview('new', '2019-04-24', 'new comment'),
      makeReview('middle', '2019-03-15', 'middle comment'),
    ];
    render(<ReviewList reviews={reviews} />);
    const items = screen.getAllByRole('listitem');
    expect(items[0]).toHaveTextContent('new comment');
    expect(items[2]).toHaveTextContent('old comment');
  });

  it('форматирует дату как April 2019', () => {
    const reviews = [makeReview('1', '2019-04-24')];
    render(<ReviewList reviews={reviews} />);
    expect(screen.getByText('April 2019')).toBeInTheDocument();
  });
});
