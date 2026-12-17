// ============================================================
// apiSlice.js  ->  ONE central "delivery service" that talks
// to the backend (Express server) using RTK Query.
// It holds the shared settings every API request will use.
// ============================================================

// createApi      = builds the API slice (reducer + middleware + auto-made hooks).
// fetchBaseQuery = a small wrapper around the browser's fetch(). It turns your
//                  data into JSON and reads JSON replies for you (no res.json() needed).
// The path ends in "/react" so RTK Query also creates React hooks
// like useGetTodosQuery for you automatically.
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// export so store.js (and other files) can use it.
export const apiSlice = createApi({
  // baseQuery = the function used to SEND every HTTP request.
  baseQuery: fetchBaseQuery({
    // baseUrl = text added in front of every request URL.
    // "" (empty) means: send to the same address as the React app (localhost:5173).
    // The proxy in vite.config.js then forwards "/api/..." calls to the backend on port 4000.
    baseUrl: "",

    // credentials: "include" = send cookies with every request (and accept cookies from the server).
    // Needed if the backend keeps the login token (JWT) in a cookie.
    credentials: "include",
  }),

  // tagTypes = labels for cached data. Example: a "get todos" query PROVIDES the tag "Todo",
  // a "create todo" mutation INVALIDATES it, and RTK Query refetches the list automatically.
  // Empty for now; add names like ["Todo"] when you need them.
  tagTypes: [],

  // endpoints = the list of API calls. Empty {} for now, on purpose.
  // Each feature adds its own calls later from its own file using apiSlice.injectEndpoints().
  // The ( ) around { } are REQUIRED so JavaScript returns an empty object
  // (without them, { } would be read as an empty function body and return undefined).
  endpoints: () => ({}),
});
