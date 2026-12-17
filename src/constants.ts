// Параметры из README.md файла задания
export const DELAY = 400;
export const RETRIES = 2;
export const PREFIX = 'six-cities';
export const PAGE_SIZE = 6;
export const RECENT_COUNT = 4;

export const DEFAULT_CITY = 'Paris';

export const CITIES = [
  'Paris',
  'Cologne',
  'Brussels',
  'Amsterdam',
  'Hamburg',
  'Dusseldorf',
] as const;

export type CityName = (typeof CITIES)[number];
