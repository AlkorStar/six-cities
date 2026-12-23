import type {RootState} from './index';

export const selectCity = (state: RootState) => state.city;
export const selectOffers = (state: RootState) => state.offers.offers;

export const selectAuthInfo = (state: RootState) => state.user.authInfo;
export const selectIsAuth = (state: RootState) => Boolean(state.user.authInfo);

export const selectFavorites = (state: RootState) => state.favorites.favorites;
