import {createSlice, type PayloadAction} from '@reduxjs/toolkit';
import type {OfferPreview} from '../../types';

interface FavoritesState {
  favorites: OfferPreview[];
}

const initialState: FavoritesState = {
  favorites: [],
};

export const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    setFavorites(state, action: PayloadAction<OfferPreview[]>) {
      state.favorites = action.payload;
    },
    removeFavorite(state, action: PayloadAction<string>) {
      state.favorites = state.favorites.filter((offer) => offer.id !== action.payload);
    },
  },
});

export const {setFavorites, removeFavorite} = favoritesSlice.actions;
export const favoritesReducer = favoritesSlice.reducer;
