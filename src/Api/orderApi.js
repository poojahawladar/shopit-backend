import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const orderApi = createApi({
  reducerPath: 'orderApi',
  baseQuery: fetchBaseQuery({ baseUrl: "/api/v1" }),
  tagTypes:["Order","AdminOrders"],
  endpoints: (builder) => ({
    createNewOrder: builder.mutation({
      query: (body) => ({
        url: "/orders/new",
        method: "POST",
        body
      }),
    }),
    myOrders: builder.query({
      query: () => `/me/orders`
    }),
    orderDetails: builder.query({
      query: (id) => `/orderdetails/${id}`, // ✅ Match backend
     providesTags:['Order']
    }),
    stripeCheckoutSession: builder.mutation({
      query: (body) => ({
        url: "/payment/checkout_session",
        method: "POST",
        body
      }),
    }),
    getDashboardSales: builder.query({
      query: ({ startDate, endDate }) => ({
        url: `/admin/getSales?startDate=${startDate}&endDate=${endDate}`,
      }),
    }),
    getAdminOrderDetails: builder.query({
      query: (id) => `/admin/orders`, // ✅ Match backend
     providesTags:['AdminOrders']
    }),
    deleteOrder:builder.mutation({
      query(id)
      {
        return {
          url :`/admin/orders/${id}`,
          method:"DELETE"
        };
      },
      invalidatesTags:["AdminOrders"]
    }),
    updateOrder: builder.mutation({
      query: ({ id, body }) => ({
        url: `/admin/orders/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ['Order'], // To invalidate cache related to the orders
    }),
    
  }),
});

export const {
  useCreateNewOrderMutation,
  useStripeCheckoutSessionMutation,
  useMyOrdersQuery,
  useOrderDetailsQuery,
  useLazyGetDashboardSalesQuery,
  useGetAdminOrderDetailsQuery ,
  useDeleteOrderMutation,
  useUpdateOrderMutation// ✅ this works with `orderDetails` endpoint
} = orderApi;
