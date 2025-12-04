// import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
// import axios from "axios";

// // Check if user is already logged in (from LocalStorage)
// const userInfoFromStorage = localStorage.getItem("userInfo")
//   ? JSON.parse(localStorage.getItem("userInfo"))
//   : null;

// // Async Action: Login
// export const login = createAsyncThunk(
//   "user/login",
//   async ({ email, password }, thunkAPI) => {
//     try {
//       const config = {
//         headers: {
//           "Content-Type": "application/json",
//         },
//       };

//       const { data } = await axios.post(
//         "http://localhost:5000/api/users/login",
//         { email, password },
//         config
//       );

//       // Save user to browser storage so they stay logged in
//       localStorage.setItem("userInfo", JSON.stringify(data));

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

// // Async Action: Logout
// export const logout = createAsyncThunk("user/logout", async () => {
//   localStorage.removeItem("userInfo");
//   return null;
// });

// const userSlice = createSlice({
//   name: "user",
//   initialState: {
//     userInfo: userInfoFromStorage,
//     loading: false,
//     error: null,
//   },
//   reducers: {},
//   extraReducers: (builder) => {
//     builder
//       // Login Cases
//       .addCase(login.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(login.fulfilled, (state, action) => {
//         state.loading = false;
//         state.userInfo = action.payload;
//       })
//       .addCase(login.rejected, (state, action) => {
//         state.loading = false;
//         state.error = action.payload;
//       })
//       // Logout Case
//       .addCase(logout.fulfilled, (state) => {
//         state.userInfo = null;
//       });
//   },
// });

// export default userSlice.reducer;
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const userInfoFromStorage = localStorage.getItem("userInfo")
  ? JSON.parse(localStorage.getItem("userInfo"))
  : null;

// 1. LOGIN Action (Existing)
export const login = createAsyncThunk(
  "user/login",
  async ({ email, password }, thunkAPI) => {
    try {
      const config = { headers: { "Content-Type": "application/json" } };
      const { data } = await axios.post(
        "http://localhost:5000/api/users/login",
        { email, password },
        config
      );
      localStorage.setItem("userInfo", JSON.stringify(data));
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

// 2. REGISTER Action (NEW)
export const register = createAsyncThunk(
  "user/register",
  async ({ name, email, password }, thunkAPI) => {
    try {
      const config = { headers: { "Content-Type": "application/json" } };

      // Hit the Backend Register Route
      const { data } = await axios.post(
        "http://localhost:5000/api/users",
        { name, email, password },
        config
      );

      // Auto-Login: Save user to storage immediately after sign up
      localStorage.setItem("userInfo", JSON.stringify(data));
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

// 3. LOGOUT Action (Existing)
export const logout = createAsyncThunk("user/logout", async () => {
  localStorage.removeItem("userInfo");
  return null;
});

export const listUsers = createAsyncThunk("user/list", async (_, thunkAPI) => {
  try {
    const { userLogin } = thunkAPI.getState();
    const { userInfo } = userLogin;
    const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
    const { data } = await axios.get("http://localhost:5000/api/users", config);
    return data;
  } catch (error) {
    return thunkAPI.rejectWithValue(error.message);
  }
});

// 2. Delete User (NEW)
export const deleteUser = createAsyncThunk(
  "user/delete",
  async (id, thunkAPI) => {
    try {
      const { userLogin } = thunkAPI.getState();
      const { userInfo } = userLogin;
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };

      await axios.delete(`http://localhost:5000/api/users/${id}`, config);
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// 4. Update Profile
export const updateUserProfile = createAsyncThunk(
  "user/updateProfile",
  async (user, thunkAPI) => {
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
        "http://localhost:5000/api/users/profile",
        user,
        config
      );

      // Update Local Storage with new name/email
      localStorage.setItem("userInfo", JSON.stringify(data));
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const userSlice = createSlice({
  name: "user",
  initialState: {
    userInfo: userInfoFromStorage,
    loading: false,
    error: null,
    userList: { users: [], loading: false, error: null, successDelete: false },
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // --- Login Cases ---
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.userInfo = action.payload;
      })
      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // --- Register Cases (NEW) ---
      .addCase(register.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.loading = false;
        state.userInfo = action.payload; // Updates the state with new user info
      })
      .addCase(register.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // --- Logout Case ---
      .addCase(logout.fulfilled, (state) => {
        state.userInfo = null;
      })
      .addCase(listUsers.pending, (state) => {
        state.userList.loading = true;
      })
      .addCase(listUsers.fulfilled, (state, action) => {
        state.userList.loading = false;
        state.userList.users = action.payload;
        state.userList.successDelete = false; // Reset delete success on list load
      })
      .addCase(listUsers.rejected, (state, action) => {
        state.userList.loading = false;
        state.userList.error = action.payload;
      })

      // Delete User Cases (NEW)
      .addCase(deleteUser.pending, (state) => {
        state.userList.loading = true;
      })
      .addCase(deleteUser.fulfilled, (state) => {
        state.userList.loading = false;
        state.userList.successDelete = true; // Trigger reload in UI
      })
      .addCase(deleteUser.rejected, (state, action) => {
        state.userList.loading = false;
        state.userList.error = action.payload;
      })
      .addCase(updateUserProfile.fulfilled, (state, action) => {
        state.userInfo = action.payload; // Update global state instantly
        state.success = true;
      });
  },
});

export default userSlice.reducer;
