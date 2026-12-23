import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./CartSlice";
import ProductReducer from "./ProductSlice"

export const store = configureStore({
  reducer: {
    product:ProductReducer,
    cart: cartReducer,
  },
});
