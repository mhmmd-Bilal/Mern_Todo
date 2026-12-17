// ============================================================
// store.js  ->  The ONE central "box" that holds shared data
// for the whole app. Think of it as a building, and each slice
// (api, auth) is a room inside it.
// ============================================================

// configureStore = the function from Redux Toolkit that BUILDS the store.
// The { } curly braces mean it's a "named import": the name must match exactly.
import { configureStore } from "@reduxjs/toolkit";

// apiSlice = our RTK Query setup (File 2). It talks to the backend.
// Also a named import, because apiSlice.js uses "export const apiSlice".
import { apiSlice } from "./slices/apiSlice";

// authReducer = the reducer from authSlice.js (File 3).
// No { } here because authSlice.js uses "export default".
// With a default import you can choose any name you like.
import authReducer from "./slices/authSlice";

// Create the store and export it, so main.jsx can give it to React.
export const store = configureStore({
  // reducer: a list of every "room" (slice) in the store.
  // Each KEY becomes the name in the store, each VALUE is the reducer that manages it.
  // After this, the store looks like: { api: {...}, auth: { userData: ... } }
  reducer: {
    // [ ] = "computed key": use the VALUE of apiSlice.reducerPath as the key.
    // reducerPath is "api" by default, so this is the same as:  api: apiSlice.reducer
    // apiSlice.reducer stores cached API responses, loading flags and errors (RTK Query writes it for you).
    [apiSlice.reducerPath]: apiSlice.reducer,

    // Register the auth reducer under the name "auth".
    // That's why components read the user with: state.auth.userData
    auth: authReducer,
  },

  // middleware = code that runs between "dispatch an action" and "reducer updates state".
  // getDefaultMiddleware() gives Redux Toolkit's built-in list (thunk + safety checks).
  // .concat(...) adds RTK Query's middleware to the END of that list.
  // WITHOUT this line, RTK Query hooks will NOT send API requests!
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
});
