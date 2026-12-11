import type {OfferPreview} from '../types';

export const mockOffers: OfferPreview[] = [
  {
    id: '1',
    title: 'Beautiful & luxurious apartment at great location',
    type: 'apartment',
    price: 120,
    previewImage: 'img/apartment-01.jpg',
    city: {
      name: 'Paris',
      location: {latitude: 48.85661, longitude: 2.351499, zoom: 13},
    },
    location: {latitude: 48.85661, longitude: 2.351499, zoom: 16},
    isFavorite: false,
    isPremium: true,
    rating: 4.8,
  },
  {
    id: '2',
    title: 'Wood and stone place',
    type: 'room',
    price: 80,
    previewImage: 'img/room.jpg',
    city: {
      name: 'Paris',
      location: {latitude: 48.85661, longitude: 2.351499, zoom: 13},
    },
    location: {latitude: 48.86661, longitude: 2.361499, zoom: 16},
    isFavorite: true,
    isPremium: false,
    rating: 4.1,
  },
  {
    id: '3',
    title: 'Canal View Prinsengracht',
    type: 'house',
    price: 132,
    previewImage: 'img/apartment-02.jpg',
    city: {
      name: 'Amsterdam',
      location: {latitude: 52.37454, longitude: 4.897976, zoom: 13},
    },
    location: {latitude: 52.38454, longitude: 4.907976, zoom: 16},
    isFavorite: false,
    isPremium: false,
    rating: 4.9,
  },
  {
    id: '4',
    title: 'Nice, cozy, warm big bed apartment',
    type: 'hotel',
    price: 200,
    previewImage: 'img/apartment-03.jpg',
    city: {
      name: 'Amsterdam',
      location: {latitude: 52.37454, longitude: 4.897976, zoom: 13},
    },
    location: {latitude: 52.36454, longitude: 4.887976, zoom: 16},
    isFavorite: false,
    isPremium: true,
    rating: 3.0,
  },
];
