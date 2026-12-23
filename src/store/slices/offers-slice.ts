import {createSlice, type PayloadAction} from '@reduxjs/toolkit';
import type {OfferPreview} from '../../types';

interface OffersState {
  offers: OfferPreview[];
}

const initialState: OffersState = {
  offers: [],
};

export const offersSlice = createSlice({
  name: 'offers',
  initialState,
  reducers: {
    setOffers(state, action: PayloadAction<OfferPreview[]>) {
      state.offers = action.payload;
    },
    updateFavorite(state, action: PayloadAction<{offerId: string; isFavorite: boolean}>) {
      const offer = state.offers.find((item) => item.id === action.payload.offerId);
      if (offer) {
        offer.isFavorite = action.payload.isFavorite;
      }
    },
  },
});

export const {setOffers, updateFavorite} = offersSlice.actions;
export const offersReducer = offersSlice.reducer;
