import type {Review} from '../types';

export const mockReviews: Review[] = [
  {
    id: 'r1',
    date: '2019-04-24',
    user: {name: 'Max', avatarUrl: '/img/avatars/user-1.svg', isPro: false},
    comment: 'A quiet cozy and picturesque that hides behind a river by the unique lightness of Amsterdam.',
    rating: 4,
  },
  {
    id: 'r2',
    date: '2019-04-12',
    user: {name: 'Sophie', avatarUrl: '/img/avatars/user-2.svg', isPro: false},
    comment: 'Great location, five minutes to the canals. The bed is huge and the kitchen has everything you need.',
    rating: 5,
  },
  {
    id: 'r3',
    date: '2019-04-03',
    user: {name: 'Christopher', avatarUrl: '/img/avatars/user-4.svg', isPro: false},
    comment: 'Nice and clean, but the street gets noisy on Friday nights.',
    rating: 3,
  },
];
