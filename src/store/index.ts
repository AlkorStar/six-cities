import {configureStore} from '@reduxjs/toolkit';
import {cityReducer} from './slices/city-slice';
import {offersReducer} from './slices/offers-slice';

export const store = configureStore({
  reducer: {
    city: cityReducer,
    offers: offersReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
