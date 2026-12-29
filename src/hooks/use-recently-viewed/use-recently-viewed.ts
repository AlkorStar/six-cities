import {useCallback} from 'react';
import {usePersistentState} from '../use-persistent-state/use-persistent-state';
import {RECENT_COUNT} from '../../constants';
import type {OfferPreview} from '../../types';

const isOffersArray = (value: unknown): value is OfferPreview[] => {
  if (!Array.isArray(value)) {
    return false;
  }
  return value.every((item: unknown) => {
    if (typeof item !== 'object' || item === null) {
      return false;
    }
    if (!('id' in item)) {
      return false;
    }
    return typeof item.id === 'string';
  });
};

export function useRecentlyViewed(): [
  OfferPreview[],
  (offer: OfferPreview) => void,
] {
  const [recentlyViewed, setRecentlyViewed] = usePersistentState<OfferPreview[]>(
    'recent',
    [],
    isOffersArray,
  );

  const addRecentlyViewed = useCallback(
    (offer: OfferPreview) => {
      setRecentlyViewed((prev) => {
        const filtered = prev.filter((item) => item.id !== offer.id);
        return [offer, ...filtered].slice(0, RECENT_COUNT);
      });
    },
    [setRecentlyViewed],
  );

  return [recentlyViewed, addRecentlyViewed];
}
