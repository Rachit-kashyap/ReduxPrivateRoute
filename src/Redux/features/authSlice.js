import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    isLogin: false,
    user: null,
    isLoading: false,
  },
  reducers: {
    handelRegister: (state, action) => {
      state.user = action.payload;
      state.isLogin = false;
    },

    handelLogin: (state, action) => {
      state.user = action.payload;
      state.isLogin = true;
    },

    handelLogout: (state) => {
      state.user = null;
      state.isLogin = false;
    },
  },
});

export const { handelRegister, handelLogin, handelLogout } =
  authSlice.actions;

export default authSlice.reducer;