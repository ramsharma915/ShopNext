import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({

  name: "cart",

  initialState: {
    cartItems: localStorage.getItem('cartItems')?JSON.parse(localStorage.getItem('cartItems')):[],
  },

  reducers: {

    addToCart: (state, action) => {

      const product = action.payload;

      const existingProduct = state.cartItems.find(
        (item) => item._id === product._id
      );

      if (existingProduct) {
        existingProduct.quantity += 1;
      } else {
        state.cartItems.push({
          ...product,
          quantity: 1,
        });
      }
      localStorage.setItem('cartItems',JSON.stringify(state.cartItems))
    },

    removeFromCart: (state, action) => {

      state.cartItems = state.cartItems.filter(
        (item) => item._id !== action.payload
      );

    },

    increaseQuantity: (state, action) => {

      const product = state.cartItems.find(
        (item) => item._id === action.payload
      );

      if (product) {
        product.quantity += 1;
      }

    },

    decreaseQuantity: (state, action) => {

      const product = state.cartItems.find(
        (item) => item._id === action.payload
      );

      if (product && product.quantity > 1) {
        product.quantity -= 1;
      }

    },

  },

});

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} = cartSlice.actions;

export default cartSlice.reducer;
