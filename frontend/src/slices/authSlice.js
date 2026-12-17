// ============================================================
// authSlice.js  ->  The "security desk" that remembers WHO is
// logged in. It keeps the user in Redux (so every component can
// read it) AND in localStorage (so the user stays logged in after
// refreshing the page).
// ============================================================

// createSlice = makes the state, the reducers and the action creators in ONE step.
import { createSlice } from "@reduxjs/toolkit";

// initialState = the value this slice starts with when the app loads.
const initialState = {
  // Read the saved user from the browser.
  // localStorage.getItem returns a STRING, or null if nothing was saved.
  // condition ? ifTrue : ifFalse  (this is called a "ternary operator")
  userData: localStorage.getItem("userData")
    ? JSON.parse(localStorage.getItem("userData")) // saved -> turn the string back into an object
    : null, // nothing saved -> null means "nobody is logged in"
};

const authSlice = createSlice({
  // name = prefix for every action type, e.g. "auth/setCredentials" (you can see it in Redux DevTools).
  name: "auth",

  // Shorthand for  initialState: initialState
  initialState,

  // reducers = functions that CHANGE this slice's state. One function per way to change it.
  reducers: {
    // Call this right after a successful login.
    // state  = current auth state, e.g. { userData: null }
    // action = the message sent; whatever you pass in is in action.payload
    setCredentials: (state, action) => {
      // Save the user into Redux.
      // Writing state.userData = ... directly is OK ONLY inside createSlice,
      // because a library called Immer safely makes a new state object for you.
      state.userData = action.payload;

      // Save a copy in the browser so it survives a page refresh.
      // localStorage can only store strings, so turn the object into a string first.
      localStorage.setItem("userData", JSON.stringify(action.payload));
    },

    // Call this when the user logs out. No payload needed, so only "state".
    logout: (state) => {
      // Remove the user from Redux -> the UI shows the logged-out view right away.
      state.userData = null;

      // Remove ONLY the saved user from the browser.
      // (localStorage.clear() would also delete other saved things like theme settings.)
      localStorage.removeItem("userData");
    },
  },
});

// createSlice auto-makes an "action creator" for every reducer above.
// Pull them out of authSlice.actions and export them by name.
// Use them in components like:  dispatch(setCredentials(user))  or  dispatch(logout())
export const { setCredentials, logout } = authSlice.actions;

// Export the reducer as the default export. store.js imports it and registers it as "auth".
export default authSlice.reducer;
