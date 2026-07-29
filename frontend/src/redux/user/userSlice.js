import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  currentUser: null,
  loading: false,
  error: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,

  reducers: {
    // ==========================
    // Sign Up
    // ==========================
    signUpStart: (state) => {
      state.loading = true;
      state.error = null;
    },

    signUpSuccess: (state) => {
      state.loading = false;
      state.error = null;
    },

    signUpFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // ==========================
    // Sign In
    // ==========================
    signInStart: (state) => {
      state.loading = true;
      state.error = null;
    },

    signInSuccess: (state, action) => {
      state.loading = false;
      state.currentUser = action.payload;
      state.error = null;
    },

    signInFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },

    // ==========================
    // Sign Out
    // ==========================
    signOut: (state) => {
      state.currentUser = null;
      state.loading = false;
      state.error = null;
    },
  },
});

export const {
  signUpStart,
  signUpSuccess,
  signUpFailure,
  signInStart,
  signInSuccess,
  signInFailure,
  signOut,
} = userSlice.actions;

export default userSlice.reducer;