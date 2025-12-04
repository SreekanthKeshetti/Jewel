import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// 1. Create Appointment (User)
export const createAppointment = createAsyncThunk(
  "appointment/create",
  async (appointmentData, thunkAPI) => {
    try {
      const config = { headers: { "Content-Type": "application/json" } };
      const { data } = await axios.post(
        "http://localhost:5000/api/appointments",
        appointmentData,
        config
      );
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

// 2. List Appointments (Admin)
export const listAppointments = createAsyncThunk(
  "appointment/list",
  async (_, thunkAPI) => {
    try {
      const { userLogin } = thunkAPI.getState();
      const { userInfo } = userLogin;
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };

      const { data } = await axios.get(
        "http://localhost:5000/api/appointments",
        config
      );
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);
// 3. Update Appointment Status (Admin)
export const updateAppointment = createAsyncThunk(
  "appointment/update",
  async ({ id, status }, thunkAPI) => {
    try {
      const { userLogin } = thunkAPI.getState();
      const { userInfo } = userLogin;

      const config = {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${userInfo.token}`,
        },
      };

      await axios.put(
        `http://localhost:5000/api/appointments/${id}`,
        { status },
        config
      );

      // After update, re-fetch the list so the UI updates instantly
      thunkAPI.dispatch(listAppointments());
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const appointmentSlice = createSlice({
  name: "appointment",
  initialState: {
    loading: false,
    success: false, // For booking success
    appointments: [], // For admin list
    error: null,
  },
  reducers: {
    resetAppointment: (state) => {
      state.success = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Create
      .addCase(createAppointment.pending, (state) => {
        state.loading = true;
      })
      .addCase(createAppointment.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(createAppointment.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // List
      .addCase(listAppointments.pending, (state) => {
        state.loading = true;
      })
      .addCase(listAppointments.fulfilled, (state, action) => {
        state.loading = false;
        state.appointments = action.payload;
      })
      .addCase(listAppointments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(updateAppointment.fulfilled, (state) => {
        // We don't really need to do anything here because we re-fetched the list
        state.loading = false;
      });
  },
});

export const { resetAppointment } = appointmentSlice.actions;
export default appointmentSlice.reducer;
