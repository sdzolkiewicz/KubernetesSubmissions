import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || 'http://localhost:3001';

export const todosApi = createApi({
  reducerPath: 'todosApi',
  baseQuery: fetchBaseQuery({ baseUrl: `${BACKEND_URL}/api` }),
  tagTypes: ['Todos'],
  endpoints: (build) => ({
    getTodos: build.query({
      query: () => '/todos',
      providesTags: ['Todos'],
    }),
    addTodo: build.mutation({
      query: (text) => ({ url: '/todos', method: 'POST', body: { text } }),
      invalidatesTags: ['Todos'],
    }),
    updateTodo: build.mutation({
      query: ({ id, ...changes }) => ({
        url: `/todos/${id}`,
        method: 'PATCH',
        body: changes,
      }),
      invalidatesTags: ['Todos'],
    }),
    deleteTodo: build.mutation({
      query: (id) => ({ url: `/todos/${id}`, method: 'DELETE' }),
      invalidatesTags: ['Todos'],
    }),
  }),
});

export const {
  useGetTodosQuery,
  useAddTodoMutation,
  useUpdateTodoMutation,
  useDeleteTodoMutation,
} = todosApi;
