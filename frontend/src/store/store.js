import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./productSlice"; // We will create this next
import userReducer from "./userSlice";
import cartReducer from "./cartSlice";
import orderReducer from "./orderSlice";
import appointmentReducer from "./appointmentSlice";

const store = configureStore({
  reducer: {
    productList: productReducer,
    cart: cartReducer,
    userLogin: userReducer,
    orderCreate: orderReducer, // <--- Add this
    appointment: appointmentReducer, // <--- Add this
  },
});

export default store;
