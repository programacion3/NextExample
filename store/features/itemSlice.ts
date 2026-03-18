import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Item, CreateItemDto, UpdateItemDto } from "@/types/item";

export const itemsApi = createApi({
  reducerPath: "itemsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://127.0.0.1:8000",
  }),
  tagTypes: ["Items"],
  endpoints: (builder) => ({
    getItems: builder.query<Item[], void>({
      query: () => "/items",
      providesTags: ["Items"],
    }),

    getItemById: builder.query<Item, number>({
      query: (id) => `/items/${id}`,
      providesTags: ["Items"],
    }),

    createItem: builder.mutation<Item, CreateItemDto>({
      query: (body) => ({
        url: "/items",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Items"],
    }),

    updateItem: builder.mutation<Item, UpdateItemDto>({
      query: ({ id, ...body }) => ({
        url: `/items/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Items"],
    }),

    deleteItem: builder.mutation<{ message: string }, number>({
      query: (id) => ({
        url: `/items/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Items"],
    }),
  }),
});

export const {
  useGetItemsQuery,
  useGetItemByIdQuery,
  useCreateItemMutation,
  useUpdateItemMutation,
  useDeleteItemMutation,
} = itemsApi;