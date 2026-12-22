import {describe, it, expect} from 'vitest';
import {offersReducer, setOffers} from './offers-slice';

describe('offersSlice', () => {
  it('начальное состояние — пустой массив', () => {
    expect(offersReducer(undefined, {type: '@@INIT'})).toEqual({offers: []});
  });

  it('setOffers заполняет список', () => {
    const offers = [{id: '1', title: 'x', type: 'apartment' as const, price: 100, previewImage: '', city: {name: 'Paris', location: {latitude: 0, longitude: 0, zoom: 13}}, location: {latitude: 0, longitude: 0, zoom: 16}, isFavorite: false, isPremium: false, rating: 4}];
    expect(offersReducer({offers: []}, setOffers(offers))).toEqual({offers});
  });
});
