import type {Offer} from '../types';

export const mockOffer: Offer = {
  id: '1',
  title: 'Beautiful & luxurious apartment at great location',
  type: 'apartment',
  price: 120,
  city: {
    name: 'Paris',
    location: {latitude: 48.85661, longitude: 2.351499, zoom: 13},
  },
  location: {latitude: 48.85661, longitude: 2.351499, zoom: 16},
  isFavorite: false,
  isPremium: true,
  rating: 4.8,
  description: 'A new spacious villa, one floor. All commodities, jacuzzi and beautiful scenery. Ideal for families.',
  bedrooms: 3,
  goods: ['Wifi', 'Heating', 'Kitchen', 'Cable TV', 'Washing machine', 'Coffee machine'],
  host: {
    name: 'Angelina',
    avatarUrl: '/img/avatars/avatar-angelina.svg',
    isPro: true,
  },
  images: [
    '/img/offers/1.jpg',
    '/img/offers/2.jpg',
    '/img/offers/3.jpg',
    '/img/offers/4.jpg',
  ],
  maxAdults: 4,
};
