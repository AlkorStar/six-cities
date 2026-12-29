import {describe, it, expect, beforeEach, afterEach} from 'vitest';
import {renderHook, act} from '@testing-library/react';
import {useRecentlyViewed} from './use-recently-viewed';
import type {OfferPreview} from '../../types';

const makeOffer = (id: string): OfferPreview => ({
  id,
  title: `Offer ${id}`,
  type: 'apartment',
  price: 100,
  previewImage: '/img/offers/1.jpg',
  city: {name: 'Paris', location: {latitude: 0, longitude: 0, zoom: 13}},
  location: {latitude: 0, longitude: 0, zoom: 16},
  isFavorite: false,
  isPremium: false,
  rating: 4,
});

beforeEach(() => {
  window.localStorage.clear();
});

afterEach(() => {
  // cleanup
});

describe('useRecentlyViewed', () => {
  it('добавляет предложение в recentlyViewed', () => {
    const {result} = renderHook(() => useRecentlyViewed());
    act(() => {
      result.current[1](makeOffer('1'));
    });
    expect(result.current[0]).toHaveLength(1);
    expect(result.current[0][0].id).toBe('1');
  });

  it('новые сверху', () => {
    const {result} = renderHook(() => useRecentlyViewed());
    act(() => {
      result.current[1](makeOffer('1'));
      result.current[1](makeOffer('2'));
    });
    expect(result.current[0].map((o) => o.id)).toEqual(['2', '1']);
  });

  it('без дублей', () => {
    const {result} = renderHook(() => useRecentlyViewed());
    act(() => {
      result.current[1](makeOffer('1'));
      result.current[1](makeOffer('2'));
      result.current[1](makeOffer('1'));
    });
    expect(result.current[0].map((o) => o.id)).toEqual(['1', '2']);
  });

  it('ограничение длины (recentCount = 4)', () => {
    const {result} = renderHook(() => useRecentlyViewed());
    act(() => {
      result.current[1](makeOffer('1'));
      result.current[1](makeOffer('2'));
      result.current[1](makeOffer('3'));
      result.current[1](makeOffer('4'));
      result.current[1](makeOffer('5'));
    });
    expect(result.current[0]).toHaveLength(4);
    expect(result.current[0].map((o) => o.id)).toEqual(['5', '4', '3', '2']);
  });

  it('переживает перезагрузку (localStorage)', () => {
    const {result, unmount} = renderHook(() => useRecentlyViewed());
    act(() => {
      result.current[1](makeOffer('1'));
    });
    unmount();

    const {result: result2} = renderHook(() => useRecentlyViewed());
    expect(result2.current[0]).toHaveLength(1);
    expect(result2.current[0][0].id).toBe('1');
  });
});
