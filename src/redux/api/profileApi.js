import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { getToken } from "../../lib/utils";

export const profileApi = createApi({
  reducerPath: "profileApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:5000/api",
    prepareHeaders: (headers) => {
      const token = getToken();
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Profile"],
  endpoints: (builder) => ({
    // Upload profile picture
    uploadProfilePicture: builder.mutation({
      query: (formData) => ({
        url: "/profile-picture/upload",
        method: "POST",
        body: formData,
        // Don't set Content-Type header, let the browser set it with boundary for multipart/form-data
      }),
      invalidatesTags: ["Profile"],
    }),

    // Get user profile
    getUserProfile: builder.query({
      query: () => "/users/profile",
      providesTags: ["Profile"],
    }),

    // Delete profile picture
    deleteProfilePicture: builder.mutation({
      query: () => ({
        url: "/profile-picture",
        method: "DELETE",
      }),
      invalidatesTags: ["Profile"],
    }),
  }),
});

export const {
  useUploadProfilePictureMutation,
  useGetUserProfileQuery,
  useDeleteProfilePictureMutation,
} = profileApi; 