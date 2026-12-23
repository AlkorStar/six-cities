import {createAsyncThunk} from '@reduxjs/toolkit';
import type {AxiosInstance} from 'axios';
import type {AuthInfo, OfferPreview} from '../types';
import {TOKEN_KEY} from '../services/api';
import {setAuthInfo} from './slices/user-slice';
import {setOffers} from './slices/offers-slice';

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
  },
);
