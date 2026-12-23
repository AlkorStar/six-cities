import {createSlice, type PayloadAction} from '@reduxjs/toolkit';
import type {AuthInfo} from '../../types';

interface UserState {
  authInfo: AuthInfo | null;
}

const initialState: UserState = {
  authInfo: null,
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setAuthInfo(state, action: PayloadAction<AuthInfo | null>) {
      state.authInfo = action.payload;
    },
  },
});

export const {setAuthInfo} = userSlice.actions;
export const userReducer = userSlice.reducer;
