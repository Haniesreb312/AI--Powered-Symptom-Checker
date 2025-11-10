import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import User from '../model/User.ts';

export const userSlice = createApi({
   reducerPath: 'userApi',
   baseQuery: fetchBaseQuery({
      baseUrl: 'http://localhost:8000',
      prepareHeaders: (headers, { getState }) => {
         // @ts-ignore
         const token = getState().auth?.token;
         if (token) {
            headers.set('Authorization', `Bearer ${token}`);
         }
         headers.set('Content-Type', 'application/json');
         return headers;
      },
   }),
   tagTypes: ['User'],
   endpoints: builder => ({
      getUser: builder.query<User, void>({
         query: () => 'user',
         providesTags: ['User'],
      }),
   }),
});

export const { useGetUserQuery } = userSlice;
