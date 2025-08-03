import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const orderItemApi = createApi({
  reducerPath: "orderItemApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:5000/api",
    prepareHeaders: (headers) => {
      const token = localStorage.getItem("token");
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["OrderItem"],
  endpoints: (builder) => ({
    getOrderItems: builder.query({
      query: () => ({
        url: "/orderitems",
        method: "GET",
      }),
      providesTags: ["OrderItem"],
    }),
    createOrderItem: builder.mutation({
      query: (body) => ({
        url: "/orderitems",
        method: "POST",
        body,
      }),
      invalidatesTags: ["OrderItem"],
    }),
    updateOrderItem: builder.mutation({
      query: ({ id, ...body }) => ({
        url: `/orderitems/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["OrderItem"],
    }),
    deleteOrderItem: builder.mutation({
      query: ({ id }) => ({
        url: `/orderitems/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["OrderItem"],
    }),
  }),
});

export const {
  useGetOrderItemsQuery,
  useCreateOrderItemMutation,
  useUpdateOrderItemMutation,
  useDeleteOrderItemMutation,
} = orderItemApi; 