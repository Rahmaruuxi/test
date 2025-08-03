import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { setToken, saveUser } from "../../lib/utils";
import { loginSuccess } from "../userSlice";

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:5000/api", // Replace with your API base URL
  }),
  tagTypes: ["Auth"],
  endpoints: (builder) => ({
    login: builder.mutation({
      query: ({ email, password }) => ({
        url: "/auth/login",
        method: "POST",
        body: { email, password },
      }),
      invalidatesTags: ["Auth"],
      onQueryStarted: async (arg, { dispatch, queryFulfilled }) => {
        try {
          const { data } = await queryFulfilled;
          console.log("Login successful:", data);
          setToken(data?.token); // Store token in local storage or state
          saveUser(data?.user);
          // Dispatch login success action
          dispatch(loginSuccess({ user: data?.user, token: data?.token }));
        } catch (error) {
          // Handle login error
          console.error("Login failed:", error);
          throw new Error(error?.message);
        }
      },
    }),
    register: builder.mutation({
      query: ({ name, email, password }) => ({
        url: "/users/register",
        method: "POST",
        body: { name, email, password },
      }),
      invalidatesTags: ["Auth"],
      onQueryStarted: async (arg, { dispatch, queryFulfilled }) => {
        try {
          const { data } = await queryFulfilled;
          console.log("Registration successful:", data);
          setToken(data?.token); // Store token in local storage or state
          saveUser(data?.user);
          // Dispatch login success action for registration too
          dispatch(loginSuccess({ user: data?.user, token: data?.token }));
        } catch (error) {
          // Handle registration error
          console.error("Registration failed:", error);
          throw new Error(error?.message);
        }
      },
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation } = authApi;
