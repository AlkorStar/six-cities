import {configureStore} from '@reduxjs/toolkit';
import {api} from '../services/api';
import {cityReducer} from './slices/city-slice';
import {offersReducer} from './slices/offers-slice';
import {userReducer} from './slices/user-slice';
import {favoritesReducer} from './slices/favorites-slice';

export const store = configureStore({
  reducer: {
    city: cityReducer,
    offers: offersReducer,
    user: userReducer,
    favorites: favoritesReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: {
        extraArgument: api,
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
