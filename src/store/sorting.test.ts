import {describe, it, expect} from 'vitest';
import {sortOffers, SortType} from './sorting';
import type {OfferPreview} from '../types';

const makeOffer = (id: string, price: number, rating: number): OfferPreview => ({
  id,
  title: `Offer ${id}`,
  type: 'apartment',
  price,
  previewImage: '/img/offers/1.jpg',
  city: {name: 'Paris', location: {latitude: 0, longitude: 0, zoom: 13}},
  location: {latitude: 0, longitude: 0, zoom: 16},
  isFavorite: false,
  isPremium: false,
  rating,
});

const offers = [
  makeOffer('1', 120, 4.8),
  makeOffer('2', 80, 4.1),
  makeOffer('3', 132, 4.9),
];

describe('sortOffers', () => {
  it('Popular — возвращает как есть', () => {
    expect(sortOffers(offers, SortType.Popular).map((o) => o.id)).toEqual(['1', '2', '3']);
  });

  it('Price low to high — по возрастанию цены', () => {
    expect(sortOffers(offers, SortType.PriceLowToHigh).map((o) => o.id)).toEqual(['2', '1', '3']);
  });

  it('Price high to low — по убыванию цены', () => {
    expect(sortOffers(offers, SortType.PriceHighToLow).map((o) => o.id)).toEqual(['3', '1', '2']);
  });

  it('Top rated first — по убыванию рейтинга', () => {
    expect(sortOffers(offers, SortType.TopRatedFirst).map((o) => o.id)).toEqual(['3', '1', '2']);
  });
});
