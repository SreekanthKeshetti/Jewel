// import { createSlice } from "@reduxjs/toolkit";

// // 1. Check if there are items in LocalStorage (Browser Memory)
// // So if user refreshes, cart is not empty
// const cartItemsFromStorage = localStorage.getItem("cartItems")
//   ? JSON.parse(localStorage.getItem("cartItems"))
//   : [];

// const initialState = {
//   cartItems: cartItemsFromStorage,
// };

// const cartSlice = createSlice({
//   name: "cart",
//   initialState,
//   reducers: {
//     // Add Item Logic
//     addToCart: (state, action) => {
//       const item = action.payload;

//       // Check if item already exists in cart
//       const existItem = state.cartItems.find((x) => x._id === item._id);

//       if (existItem) {
//         // If exists, update it (e.g., change qty from 1 to 2)
//         state.cartItems = state.cartItems.map((x) =>
//           x._id === existItem._id ? item : x
//         );
//       } else {
//         // If not, add new item
//         state.cartItems = [...state.cartItems, item];
//       }

//       // Save to Browser Storage
//       localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
//     },

//     // Remove Item Logic
//     removeFromCart: (state, action) => {
//       // Filter out the item matching the ID
//       state.cartItems = state.cartItems.filter((x) => x._id !== action.payload);

//       // Update Storage
//       localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
//     },
//   },
// });

// export const { addToCart, removeFromCart } = cartSlice.actions;
// export default cartSlice.reducer;
import { createSlice } from "@reduxjs/toolkit";

// Load initial state from LocalStorage
const cartItemsFromStorage = localStorage.getItem("cartItems")
  ? JSON.parse(localStorage.getItem("cartItems"))
  : [];

const shippingAddressFromStorage = localStorage.getItem("shippingAddress")
  ? JSON.parse(localStorage.getItem("shippingAddress"))
  : {};

const initialState = {
  cartItems: cartItemsFromStorage,
  shippingAddress: shippingAddressFromStorage,
  paymentMethod: "Razorpay", // Default method
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const existItem = state.cartItems.find((x) => x._id === item._id);

      if (existItem) {
        state.cartItems = state.cartItems.map((x) =>
          x._id === existItem._id ? item : x
        );
      } else {
        state.cartItems = [...state.cartItems, item];
      }
      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
    },

    removeFromCart: (state, action) => {
      state.cartItems = state.cartItems.filter((x) => x._id !== action.payload);
      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
    },

    // --- NEW: Save Shipping Address ---
    saveShippingAddress: (state, action) => {
      state.shippingAddress = action.payload;
      localStorage.setItem("shippingAddress", JSON.stringify(action.payload));
    },

    // --- NEW: Save Payment Method ---
    savePaymentMethod: (state, action) => {
      state.paymentMethod = action.payload;
      localStorage.setItem("paymentMethod", JSON.stringify(action.payload));
    },

    // --- NEW: Clear Cart after success ---
    clearCart: (state) => {
      state.cartItems = [];
      localStorage.removeItem("cartItems");
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  saveShippingAddress,
  savePaymentMethod,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
