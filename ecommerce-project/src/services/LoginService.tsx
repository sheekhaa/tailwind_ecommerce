import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const LoginService =createApi({
  reducerPath: 'loginService',
  baseQuery: fetchBaseQuery({baseUrl: 'http://localhost:3000'}),
  tagTypes: ['LoginUser'],
    endpoints: (builder) => ({     
      login: builder.mutation({
        query: (userData) => ({
          url: '/login',
          method: 'POST',
          body: userData
        }),
        invalidatesTags: ['LoginUser'],
      }),
    }),    
});
export const {useLoginMutation} = LoginService;
