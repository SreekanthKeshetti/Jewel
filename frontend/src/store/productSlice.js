// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import axios from "axios";

// const BASE_URL = "http://localhost:5000/api/products";

// // 1. Fetch ALL Products
// export const listProducts = createAsyncThunk(
//   "products/list",
//   async (_, thunkAPI) => {
//     try {
//       const { data } = await axios.get(BASE_URL);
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

// // 2. Fetch SINGLE Product (Details) -- NEW
// export const listProductDetails = createAsyncThunk(
//   "products/details",
//   async (id, thunkAPI) => {
//     try {
//       const { data } = await axios.get(`${BASE_URL}/${id}`);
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
// // 3. DELETE Product (Admin)
// export const deleteProduct = createAsyncThunk(
//   "products/delete",
//   async (id, thunkAPI) => {
//     try {
//       const { userLogin } = thunkAPI.getState();
//       const { userInfo } = userLogin;

//       const config = {
//         headers: { Authorization: `Bearer ${userInfo.token}` },
//       };

//       await axios.delete(`http://localhost:5000/api/products/${id}`, config);
//     } catch (error) {
//       return thunkAPI.rejectWithValue(error.message);
//     }
//   }
// );

// // 4. CREATE Product (Admin)
// export const createProduct = createAsyncThunk(
//   "products/create",
//   async (_, thunkAPI) => {
//     try {
//       const { userLogin } = thunkAPI.getState();
//       const { userInfo } = userLogin;

//       const config = {
//         headers: { Authorization: `Bearer ${userInfo.token}` },
//       };

//       const { data } = await axios.post(
//         `http://localhost:5000/api/products`,
//         {},
//         config
//       );
//       return data;
//     } catch (error) {
//       return thunkAPI.rejectWithValue(error.message);
//     }
//   }
// );

// const productSlice = createSlice({
//   name: "productList",
//   initialState: {
//     products: [],
//     product: {}, // Store the single product here
//     loading: false,
//     error: null,
//     successDelete: false, // Track deletion success
//     successCreate: false, // Track creation success
//     createdProduct: null, // Store the new product to redirect to it
//   },
//   reducers: {
//     resetProductState: (state) => {
//       state.successDelete = false;
//       state.successCreate = false;
//       state.createdProduct = null;
//     },
//   },
//   extraReducers: (builder) => {
//     builder
//       // List Products Cases
//       .addCase(listProducts.pending, (state) => {
//         state.loading = true;
//       })
//       .addCase(listProducts.fulfilled, (state, action) => {
//         state.loading = false;
//         state.products = action.payload;
//       })
//       .addCase(listProducts.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })

//       // Product Details Cases -- NEW
//       .addCase(listProductDetails.pending, (state) => {
//         state.loading = true;
//       })
//       .addCase(listProductDetails.fulfilled, (state, action) => {
//         state.loading = false;
//         state.product = action.payload;
//       })
//       .addCase(listProductDetails.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })

//       // Delete Cases
//       .addCase(deleteProduct.pending, (state) => {
//         state.loading = true;
//       })
//       .addCase(deleteProduct.fulfilled, (state) => {
//         state.loading = false;
//         state.successDelete = true;
//       })
//       .addCase(deleteProduct.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })

//       // Create Cases
//       .addCase(createProduct.pending, (state) => {
//         state.loading = true;
//       })
//       .addCase(createProduct.fulfilled, (state, action) => {
//         state.loading = false;
//         state.successCreate = true;
//         state.createdProduct = action.payload;
//       })
//       .addCase(createProduct.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       });
//   },
// });
// export const { resetProductState } = productSlice.actions;
// export default productSlice.reducer;
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const BASE_URL = "http://localhost:5000/api/products";

// --- THUNKS (ASYNC ACTIONS) ---

// 1. Fetch ALL Products
// export const listProducts = createAsyncThunk(
//   "products/list",
//   async (_, thunkAPI) => {
//     try {
//       const { data } = await axios.get(BASE_URL);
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
// Updating the above listProducts Thunk for accepting the category
//  1. Fetch Products (Supports optional Category)
export const listProducts = createAsyncThunk(
  "products/list",
  // arg can be: { category: "Rings", gender: "Women", minPrice: 10000, maxPrice: 50000 }
  async (filters = {}, thunkAPI) => {
    try {
      // Convert object to Query String: "category=Rings&gender=Women..."
      const params = new URLSearchParams(filters).toString();

      const { data } = await axios.get(`${BASE_URL}?${params}`);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);
// 2. Fetch SINGLE Product
export const listProductDetails = createAsyncThunk(
  "products/details",
  async (id, thunkAPI) => {
    try {
      const { data } = await axios.get(`${BASE_URL}/${id}`);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(
        error.response && error.response.data.message
          ? error.response.data.message
          : error.message
      );
    }
  }
);

// 3. DELETE Product (Admin)
export const deleteProduct = createAsyncThunk(
  "products/delete",
  async (id, thunkAPI) => {
    try {
      const { userLogin } = thunkAPI.getState();
      const { userInfo } = userLogin;

      const config = {
        headers: { Authorization: `Bearer ${userInfo.token}` },
      };

      await axios.delete(`${BASE_URL}/${id}`, config);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// 4. CREATE Product (Admin)
export const createProduct = createAsyncThunk(
  "products/create",
  async (_, thunkAPI) => {
    try {
      const { userLogin } = thunkAPI.getState();
      const { userInfo } = userLogin;

      const config = {
        headers: { Authorization: `Bearer ${userInfo.token}` },
      };

      const { data } = await axios.post(BASE_URL, {}, config);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// 5. UPDATE Product (Admin)
export const updateProduct = createAsyncThunk(
  "products/update",
  async (productData, thunkAPI) => {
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
        `${BASE_URL}/${productData._id}`,
        productData,
        config
      );
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// 6. CREATE REVIEW (User)
export const createReview = createAsyncThunk(
  "products/createReview",
  async ({ productId, review }, thunkAPI) => {
    try {
      const { userLogin } = thunkAPI.getState();
      const { userInfo } = userLogin;

      const config = {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${userInfo.token}`,
        },
      };

      await axios.post(
        `http://localhost:5000/api/products/${productId}/reviews`,
        review,
        config
      );
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response.data.message);
    }
  }
);

// --- SLICE (REDUCERS) ---

const productSlice = createSlice({
  name: "productList",
  initialState: {
    products: [],
    product: {},
    loading: false,
    error: null,
    successDelete: false,
    successCreate: false,
    successUpdate: false,
    createdProduct: null,
    successReview: false, // Track if review submitted
    errorReview: null,
  },
  reducers: {
    resetProductState: (state) => {
      state.successDelete = false;
      state.successCreate = false;
      state.successUpdate = false;
      state.createdProduct = null;
      state.error = null;
      state.successReview = false; // Reset review state
      state.errorReview = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // 1. List Products
      .addCase(listProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(listProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(listProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // 2. Product Details
      .addCase(listProductDetails.pending, (state) => {
        state.loading = true;
      })
      .addCase(listProductDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.product = action.payload;
      })
      .addCase(listProductDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // 3. Delete Product
      .addCase(deleteProduct.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteProduct.fulfilled, (state) => {
        state.loading = false;
        state.successDelete = true;
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // 4. Create Product
      .addCase(createProduct.pending, (state) => {
        state.loading = true;
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.successCreate = true;
        state.createdProduct = action.payload;
      })
      .addCase(createProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // 5. Update Product
      .addCase(updateProduct.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.successUpdate = true;
        state.product = action.payload;
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Review Cases
      .addCase(createReview.pending, (state) => {
        state.loading = true;
      })
      .addCase(createReview.fulfilled, (state) => {
        state.loading = false;
        state.successReview = true;
      })
      .addCase(createReview.rejected, (state, action) => {
        state.loading = false;
        state.errorReview = action.payload;
      });
  },
});

export const { resetProductState } = productSlice.actions;
export default productSlice.reducer;
