// Округление рейтинга
export const getRatingWidth = (rating: number): string => {
  const roundedRating = Math.round(rating);
  return `${String((roundedRating / 5) * 100)}%`;
};

// Склонение слов
export const pluralize = (count: number, singular: string, plural: string): string =>
  count === 1 ? singular : plural;
