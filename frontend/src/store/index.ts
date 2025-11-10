import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import { medicalSlice } from './medicalSlice';
import { userSlice } from './userSlice';

export const store = configureStore({
   reducer: {
      auth: authReducer,
      [userSlice.reducerPath]: userSlice.reducer,
      [medicalSlice.reducerPath]: medicalSlice.reducer,
   },
   middleware: getDefaultMiddleware =>
      getDefaultMiddleware().concat(userSlice.middleware, medicalSlice.middleware),
});
