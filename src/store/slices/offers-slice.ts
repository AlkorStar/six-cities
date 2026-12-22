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
  },
});

export const {setOffers} = offersSlice.actions;
export const offersReducer = offersSlice.reducer;
