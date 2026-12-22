import {createSlice, type PayloadAction} from '@reduxjs/toolkit';
import {DEFAULT_CITY} from '../../constants';

export const citySlice = createSlice({
  name: 'city',
  initialState: DEFAULT_CITY,
  reducers: {
    changeCity(_state, action: PayloadAction<string>) {
      return action.payload;
    },
  },
});

export const {changeCity} = citySlice.actions;
export const cityReducer = citySlice.reducer;
