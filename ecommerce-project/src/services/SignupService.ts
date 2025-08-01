import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
export const SignupService = createApi({
  reducerPath: 'signupService',
  baseQuery: fetchBaseQuery({baseUrl: 'http://localhost:3000'}),
  tagTypes: ['SignupUser'],
  endpoints: (build)=>({
    addData: build.mutation({
      query:(userData)=>({
        url: '/signup',
        method: 'POST',
        body: userData
      }),
      invalidatesTags: ['SignupUser'],
    }),
  }),
});
export const {useAddDataMutation} = SignupService;
