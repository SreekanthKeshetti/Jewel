// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import axios from "axios";

// // Async Action: Create Order
// export const createOrder = createAsyncThunk(
//   "order/create",
//   async (order, thunkAPI) => {
//     try {
//       const { userLogin } = thunkAPI.getState(); // Get User Token from State
//       const { userInfo } = userLogin;

//       const config = {
//         headers: {
//           "Content-Type": "application/json",
//           Authorization: `Bearer ${userInfo.token}`, // Send Token
//         },
//       };

//       const { data } = await axios.post(
//         "http://localhost:5000/api/orders",
//         order,
//         config
//       );

//       return data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(
//         error.response && error.response.data.message
//           ? error.response.data.message
//           : error.message
//       );
//     }
//   }
// );
// export const getOrderDetails = createAsyncThunk(
//   "order/details",
//   async (id, thunkAPI) => {
//     try {
//       const { userLogin } = thunkAPI.getState();
//       const { userInfo } = userLogin;

//       const config = {
//         headers: {
//           Authorization: `Bearer ${userInfo.token}`,
//         },
//       };

//       const { data } = await axios.get(
//         `http://localhost:5000/api/orders/${id}`,
//         config
//       );

//       return data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(
//         error.response && error.response.data.message
//           ? error.response.data.message
//           : error.message
//       );
//     }
//   }
// );

// const orderSlice = createSlice({
//   name: "order",
//   initialState: {
//     loading: false,
//     success: false,
//     order: null,
//     orderDetails: { loading: true, order: null, error: null }, // Separate state for details
//     error: null,
//   },
//   reducers: {
//     orderReset: (state) => {
//       state.loading = false;
//       state.success = false;
//       state.order = null;
//       state.error = null;
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       // Create Order Cases
//       .addCase(createOrder.pending, (state) => {
//         state.loading = true;
//       })
//       .addCase(createOrder.fulfilled, (state, action) => {
//         state.loading = false;
//         state.success = true;
//         state.order = action.payload;
//       })
//       .addCase(createOrder.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })

//       // Get Details Cases (NEW)
//       .addCase(getOrderDetails.pending, (state) => {
//         state.orderDetails.loading = true;
//       })
//       .addCase(getOrderDetails.fulfilled, (state, action) => {
//         state.orderDetails.loading = false;
//         state.orderDetails.order = action.payload;
//       })
//       .addCase(getOrderDetails.rejected, (state, action) => {
//         state.orderDetails.loading = false;
//         state.orderDetails.error = action.payload;
//       });
//   },
// });

// export const { orderReset } = orderSlice.actions;
// export default orderSlice.reducer;
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// 1. Create Order
export const createOrder = createAsyncThunk(
  "order/create",
  async (order, thunkAPI) => {
    try {
      const { userLogin } = thunkAPI.getState();
      const { userInfo } = userLogin;
      const config = {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${userInfo.token}`,
        },
      };
      const { data } = await axios.post(
        "http://localhost:5000/api/orders",
        order,
        config
      );
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// 2. Get Order Details
export const getOrderDetails = createAsyncThunk(
  "order/details",
  async (id, thunkAPI) => {
    try {
      const { userLogin } = thunkAPI.getState();
      const { userInfo } = userLogin;
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      const { data } = await axios.get(
        `http://localhost:5000/api/orders/${id}`,
        config
      );
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// 3. Pay Order
export const payOrder = createAsyncThunk(
  "order/pay",
  async ({ orderId, paymentResult }, thunkAPI) => {
    try {
      const { userLogin } = thunkAPI.getState();
      const { userInfo } = userLogin;
      const config = {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${userInfo.token}`,
        },
      };
      const { data } = await axios.put(
        `http://localhost:5000/api/orders/${orderId}/pay`,
        paymentResult,
        config
      );
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// 4. List All Orders (Admin) -- THIS WAS MISSING
export const listOrders = createAsyncThunk(
  "order/listAll",
  async (_, thunkAPI) => {
    try {
      const { userLogin } = thunkAPI.getState();
      const { userInfo } = userLogin;
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      const { data } = await axios.get(
        `http://localhost:5000/api/orders`,
        config
      );
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// 5. Deliver Order (Admin)
export const deliverOrder = createAsyncThunk(
  "order/deliver",
  async (orderId, thunkAPI) => {
    try {
      const { userLogin } = thunkAPI.getState();
      const { userInfo } = userLogin;
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      const { data } = await axios.put(
        `http://localhost:5000/api/orders/${orderId}/deliver`,
        {},
        config
      );
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);
// 6. List My Orders (User)
export const listMyOrders = createAsyncThunk(
  "order/listMy",
  async (_, thunkAPI) => {
    try {
      const { userLogin } = thunkAPI.getState();
      const { userInfo } = userLogin;
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      const { data } = await axios.get(
        "http://localhost:5000/api/orders/myorders",
        config
      );
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const orderSlice = createSlice({
  name: "order",
  initialState: {
    loading: false,
    success: false,
    order: null,
    error: null,
    orderDetails: { loading: true, order: null, error: null },
    orderList: { orders: [], loading: false, error: null }, // State for Admin List
    orderListMy: { orders: [], loading: false, error: null }, // Add this
    successDeliver: false,
  },
  reducers: {
    orderReset: (state) => {
      state.loading = false;
      state.success = false;
      state.order = null;
      state.error = null;
      state.successDeliver = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // Create
      .addCase(createOrder.pending, (state) => {
        state.loading = true;
      })
      .addCase(createOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.order = action.payload;
      })
      .addCase(createOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Details
      .addCase(getOrderDetails.pending, (state) => {
        state.orderDetails.loading = true;
      })
      .addCase(getOrderDetails.fulfilled, (state, action) => {
        state.orderDetails.loading = false;
        state.orderDetails.order = action.payload;
      })
      .addCase(getOrderDetails.rejected, (state, action) => {
        state.orderDetails.loading = false;
        state.orderDetails.error = action.payload;
      })
      // Pay
      .addCase(payOrder.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      // List Orders (Admin)
      .addCase(listOrders.pending, (state) => {
        state.orderList.loading = true;
      })
      .addCase(listOrders.fulfilled, (state, action) => {
        state.orderList.loading = false;
        state.orderList.orders = action.payload;
      })
      .addCase(listOrders.rejected, (state, action) => {
        state.orderList.loading = false;
        state.orderList.error = action.payload;
      })
      // Deliver (Admin)
      .addCase(deliverOrder.fulfilled, (state) => {
        state.loading = false;
        state.successDeliver = true;
      })
      // My Orders
      .addCase(listMyOrders.pending, (state) => {
        state.orderListMy.loading = true;
      })
      .addCase(listMyOrders.fulfilled, (state, action) => {
        state.orderListMy.loading = false;
        state.orderListMy.orders = action.payload;
      })
      .addCase(listMyOrders.rejected, (state, action) => {
        state.orderListMy.loading = false;
        state.orderListMy.error = action.payload;
      });
  },
});

export const { orderReset } = orderSlice.actions;
export default orderSlice.reducer;
