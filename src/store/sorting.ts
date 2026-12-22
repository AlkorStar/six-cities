import type {OfferPreview} from '../types';

export const SortType = {
  Popular: 'popular',
  PriceLowToHigh: 'price-asc',
  PriceHighToLow: 'price-desc',
  TopRatedFirst: 'top-rated',
} as const;

export type SortType = (typeof SortType)[keyof typeof SortType];

export const SORT_OPTIONS: {value: SortType; label: string}[] = [
  {value: SortType.Popular, label: 'Popular'},
  {value: SortType.PriceLowToHigh, label: 'Price: low to high'},
  {value: SortType.PriceHighToLow, label: 'Price: high to low'},
  {value: SortType.TopRatedFirst, label: 'Top rated first'},
];

export const sortOffers = (offers: OfferPreview[], sortType: SortType): OfferPreview[] => {
  switch (sortType) {
    case SortType.PriceLowToHigh:
      return [...offers].sort((a, b) => a.price - b.price);
    case SortType.PriceHighToLow:
      return [...offers].sort((a, b) => b.price - a.price);
    case SortType.TopRatedFirst:
      return [...offers].sort((a, b) => b.rating - a.rating);
    case SortType.Popular:
    default:
      return offers;
  }
};
