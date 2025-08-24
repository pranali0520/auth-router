import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isAuth: JSON.parse(localStorage.getItem("auth")) || false,
  user: null,
  product: [],
  //   token: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login(state, action) {
      state.isAuth = true;
      state.user = action.payload.user;
      localStorage.setItem("auth", JSON.stringify(state.isAuth));
    },
    logout(state) {
      state.isAuth = false;
      state.user = null;
      localStorage.removeItem("auth");
    },
    addProduct: (state, action) => {
      state.product = action.payload;
    },
  },
});
export const { login, logout, addProduct } = authSlice.actions;
const authReducer = authSlice.reducer;
export default authReducer;
