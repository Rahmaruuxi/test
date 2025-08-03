import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const paymentApi = createApi({
  reducerPath: "paymentApi",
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
  tagTypes: ["Payment"],
  endpoints: (builder) => ({
    createWaafiPayPayment: builder.mutation({
      query: (body) => ({
        url: "/payments/waafipay",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Payment"],
    }),
    getPaymentStatus: builder.query({
      query: (paymentId) => ({
        url: `/payments/${paymentId}`,
        method: "GET",
      }),
      providesTags: ["Payment"],
    }),
    getUserPayments: builder.query({
      query: () => ({
        url: "/payments/user/payments",
        method: "GET",
      }),
      providesTags: ["Payment"],
    }),
    refundPayment: builder.mutation({
      query: ({ paymentId, reason }) => ({
        url: `/payments/${paymentId}/refund`,
        method: "POST",
        body: { reason },
      }),
      invalidatesTags: ["Payment"],
    }),
    confirmPayment: builder.mutation({
      query: (paymentId) => ({
        url: `/payments/${paymentId}/confirm`,
        method: "POST",
      }),
      invalidatesTags: ["Payment"],
    }),
  }),
});

export const {
  useCreateWaafiPayPaymentMutation,
  useGetPaymentStatusQuery,
  useGetUserPaymentsQuery,
  useRefundPaymentMutation,
  useConfirmPaymentMutation,
} = paymentApi; 