import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const productApi = createApi({
  reducerPath: "productApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api/v1" }),
  tagTypes: ["Product", "AdminProduct", 'Reviews'], // ✅ Correct and consistent tag types

  endpoints: (builder) => ({
    // Public: Get all products with filters
    getproducts: builder.query({
      query: (params) => ({
        url: "/products",
        params: {
          page: params?.page,
          keyword: params?.keyword,
          category: params?.category,
          "ratings[gte]": params?.rating,
          "price[gte]": params?.min,
          "price[lte]": params?.max,
        },
      }),
    }),

    // Public: Get single product details
    getproductDtails: builder.query({
      query: (id) => `/products/${id}`,
      providesTags: (result, error, id) => [{ type: "Product", id }],
    }),

    // Public: Submit product review
    submitReview: builder.mutation({
      query: (body) => ({
        url: "/reviews",
        method: "PUT",
        body,
      }),
      invalidatesTags: (result, error, body) => [
        { type: "Product", id: body.productId },
      ],
    }),

    // Public: Check if user can review
    canUserReview: builder.query({
      query: (productId) => `/can_review/?productId=${productId}`,
    }),

    // Admin: Get all products
    getAdminProducts: builder.query({
      query: () => `/admin/products`,
      providesTags: ["AdminProduct"],
    }),

    // Admin: Create new product
    createProduct: builder.mutation({
      query: (body) => ({
        url: "/admin/create",
        method: "POST",
        body,
      }),
      invalidatesTags: ["AdminProduct"], // Invalidate admin products cache
    }),
    updateProduct: builder.mutation({
      query: ({ id, body }) => ({
        url: `/admin/products/${id}`, // ✅ No space!
        method: "PUT",
        body,
      }),
      invalidatesTags: ["AdminProduct", "Product"], // Invalidate admin products cache
    }),
    updateProductImages: builder.mutation({
      query: ({ id, body }) => ({
        url: `/admin/products/${id}/upload_images`, // ✅ No space!
        method: "PUT",
        body,
      }),
      invalidatesTags: ["AdminProduct", "Product"], // Invalidate admin products cache
    }),
    deleteProductImage: builder.mutation({
      query: ({ id, body }) => ({
        url: `/admin/products/${id}/delete_images`,
        method: "PUT", // ✅ must match backend
        body,
      }),
      invalidatesTags: ["AdminProduct", "Product"],
    }),
    deleteProduct: builder.mutation({
      query: (id) => ({
        url: `/admin/products/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["AdminProduct"],
    }),
    getAdminProductReview: builder.query({
      query: (productId) => `/admin/reviews?productId=${productId}`,
      providesTags: ["Reviews"],
    }),
    deleteReview: builder.mutation({
      query: ({ productId, id }) => ({
        url: `/admin/reviews?productId=${productId}&id=${id}`,
        method: "DELETE",
      }),
      // Invalidate 'Reviews' tag for the specific product to trigger a re-fetch
      invalidatesTags: (result, error, { productId }) => [
        { type: "Reviews", id: productId },
      ],
    }),
    
  }),
});

export const {
  useGetproductsQuery,
  useLazyGetAdminProductReviewQuery,
  useGetproductDtailsQuery,
  useDeleteReviewMutation,
  useSubmitReviewMutation,
  useCanUserReviewQuery,
  useGetAdminProductsQuery,
  useCreateProductMutation,
  useUpdateProductMutation ,
  useUpdateProductImagesMutation,
useDeleteProductImageMutation,
useDeleteProductMutation// ✅ Correctly named hook
} = productApi;
