import { createSlice } from '@reduxjs/toolkit';
import { AuthState } from '../model/AuthState.ts';

const initialState: AuthState = {
   isAuthenticated: false,
   token: null,
   user: null,
   roles: [],
   isLoading: false,
   error: null,
};

const authSlice = createSlice({
   name: 'auth',
   initialState,
   reducers: {
      setAuth: (state, action) => {
         state.isAuthenticated = true;
         state.token = action.payload.token;
         state.user = action.payload.user;
         state.roles = action.payload.roles;
         state.error = null;
      },
      clearAuth: state => {
         state.isAuthenticated = false;
         state.token = null;
         state.user = null;
         state.roles = [];
         state.error = null;
      },
   },
});

export const { setAuth } = authSlice.actions;

export default authSlice.reducer;
