import {createAsyncThunk} from '@reduxjs/toolkit';
import axios from 'axios';
import type {AxiosInstance} from 'axios';
import type {AuthInfo, Offer, OfferPreview, Review} from '../types';
import {TOKEN_KEY} from '../services/api';
import {setAuthInfo} from './slices/user-slice';
import {setOffers, updateFavorite} from './slices/offers-slice';
import {setFavorites, removeFavorite} from './slices/favorites-slice';

interface ThunkApiConfig {
  extra: AxiosInstance;
}

export const fetchOffers = createAsyncThunk<OfferPreview[], undefined, ThunkApiConfig>(
  'offers/fetchOffers',
  async (_arg, {extra: api, dispatch}) => {
    const {data} = await api.get<OfferPreview[]>('/offers');
    dispatch(setOffers(data));
    return data;
  },
);

export const checkAuth = createAsyncThunk<AuthInfo | null, undefined, ThunkApiConfig>(
  'user/checkAuth',
  async (_arg, {extra: api, dispatch}) => {
    try {
      const {data} = await api.get<AuthInfo>('/login');
      dispatch(setAuthInfo(data));
      return data;
    } catch {
      dispatch(setAuthInfo(null));
      return null;
    }
  },
);

export const login = createAsyncThunk<AuthInfo, {email: string; password: string}, ThunkApiConfig>(
  'user/login',
  async ({email, password}, {extra: api, dispatch}) => {
    const {data} = await api.post<AuthInfo>('/login', {email, password});
    localStorage.setItem(TOKEN_KEY, data.token);
    dispatch(setAuthInfo(data));
    return data;
  },
);

export const logout = createAsyncThunk<undefined, undefined, ThunkApiConfig>(
  'user/logout',
  async (_arg, {extra: api, dispatch}) => {
    await api.delete('/logout');
    localStorage.removeItem(TOKEN_KEY);
    dispatch(setAuthInfo(null));
    return undefined;
  },
);

export const fetchOffer = createAsyncThunk<
  Offer,
  {offerId: string; signal?: AbortSignal},
  ThunkApiConfig
>(
  'offer/fetchOffer',
  async ({offerId, signal}, {extra: api, rejectWithValue}) => {
    try {
      const {data} = await api.get<Offer>(`/offers/${offerId}`, {signal});
      return data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        return rejectWithValue(error.response.status);
      }
      return rejectWithValue('network');
    }
  },
);

export const fetchNearby = createAsyncThunk<
  OfferPreview[],
  {offerId: string; signal?: AbortSignal},
  ThunkApiConfig
>(
  'offer/fetchNearby',
  async ({offerId, signal}, {extra: api, rejectWithValue}) => {
    try {
      const {data} = await api.get<OfferPreview[]>(`/offers/${offerId}/nearby`, {signal});
      return data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        return rejectWithValue(error.response.status);
      }
      return rejectWithValue('network');
    }
  },
);

export const fetchReviews = createAsyncThunk<
  Review[],
  {offerId: string; signal?: AbortSignal},
  ThunkApiConfig
>(
  'offer/fetchReviews',
  async ({offerId, signal}, {extra: api, rejectWithValue}) => {
    try {
      const {data} = await api.get<Review[]>(`/comments/${offerId}`, {signal});
      return data;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        return rejectWithValue(error.response.status);
      }
      return rejectWithValue('network');
    }
  },
);

export const fetchFavorites = createAsyncThunk<OfferPreview[], undefined, ThunkApiConfig>(
  'favorite/fetchFavorites',
  async (_arg, {extra: api, dispatch}) => {
    const {data} = await api.get<OfferPreview[]>('/favorite');
    dispatch(setFavorites(data));
    return data;
  },
);

export const changeFavoriteStatus = createAsyncThunk<
  {offerId: string; isFavorite: boolean},
  {offerId: string; status: 0 | 1},
  ThunkApiConfig
>(
  'favorite/changeFavoriteStatus',
  async ({offerId, status}, {extra: api, dispatch, rejectWithValue}) => {
    try {
      await api.post(`/favorite/${offerId}/${String(status)}`);
      const isFavorite = status === 1;
      dispatch(updateFavorite({offerId, isFavorite}));
      if (!isFavorite) {
        dispatch(removeFavorite(offerId));
      }
      return {offerId, isFavorite};
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        return rejectWithValue(error.response.status);
      }
      return rejectWithValue('network');
    }
  },
);
