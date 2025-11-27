import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// Safe fetchDepartments thunk
export const fetchDepartments = createAsyncThunk(
  "departments/fetchDepartments",
  async (_, thunkAPI) => {
    try {
      // Try to get token from localStorage (optional)
      const Token = localStorage.getItem("token"); // can be null

      const res = await axios.get("http://localhost:8080/api/departments", {
        headers: Token
          ? { Authorization: `Bearer ${Token}` }
          : {}, // send Authorization only if token exists
      });

      // Backend returns { data: [...] }
      return res.data;
    } catch (error) {
      // Catch network / 403 / other errors
      return thunkAPI.rejectWithValue(
        error.response?.data || error.message
      );
    }
  }
);

const departmentSlice = createSlice({
  name: "departments",
  initialState: {
    data: [],
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDepartments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDepartments.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.data || []; // ensure it's always an array
      })
      .addCase(fetchDepartments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Something went wrong";
      });
  },
});

export default departmentSlice.reducer;
