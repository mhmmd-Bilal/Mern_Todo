// ============================================================
// userApiSlice.js  ->  All the User (auth) API calls.
// Plugs into apiSlice the same way todoApiSlice does.
// All three are mutations: they only run when you call them.
// ============================================================
import { apiSlice } from "./apiSlice";

const userApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // POST /api/users/auth -> data = { email, password }
    // The server sets the login cookie and returns { message, data: { name, email, id } }.
    login: builder.mutation({
      query: (data) => ({
        url: "/api/users/auth",
        method: "POST",
        body: data,
      }),
    }),

    // POST /api/users -> data = { name, email, password }
    register: builder.mutation({
      query: (data) => ({
        url: "/api/users",
        method: "POST",
        body: data,
      }),
    }),

    // POST /api/users/logout -> the server clears the cookie.
    logout: builder.mutation({
      query: () => ({
        url: "/api/users/logout",
        method: "POST",
      }),
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation, useLogoutMutation } = userApiSlice;
