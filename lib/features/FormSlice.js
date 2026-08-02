import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchUserRegister = createAsyncThunk(
  "User/Register",
  async ({ data }) => {
    const res = await fetch("https://e-commerce-backend-nine-olive.vercel.app/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        userName: data.userName,
        email: data.email,
        password: data.password,
      }),
    });
    const result = await res.json();
    if (!res.ok) {
      throw new Error(result.message);
    }
    return result;
  },
);

export const fetchUserLogin = createAsyncThunk(
  "User/Login",
  async ({ data }) => {
    const res = await fetch("https://e-commerce-backend-nine-olive.vercel.app/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: data.email,
        password: data.password,
      }),
    });
    const result = await res.json();
    if (!res.ok) {
      throw new Error(result.message);
    }
    return result;
  },
);

const initialState = {
  isRegisterLoading: false,
  isLoginLoading: false,
  user: null,
  token: null,
  loading: true,
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.loading = false;
    },
    finishLoading: (state) => {
      state.loading = false;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    },
  },
  extraReducers(builder) {
    builder
      .addCase(fetchUserRegister.pending, (state) => {
        state.isRegisterLoading = true;
      })
      .addCase(fetchUserRegister.fulfilled, (state, action) => {
        state.isRegisterLoading = false;
        state.user = action.payload;
        state.token = action.payload.token;
        localStorage.setItem("token", action.payload.token);
        localStorage.setItem("user", JSON.stringify(action.payload));
      })
      .addCase(fetchUserRegister.rejected, (state) => {
        state.isRegisterLoading = false;
      })
      .addCase(fetchUserLogin.pending, (state) => {
        state.isLoginLoading = true;
      })
      .addCase(fetchUserLogin.fulfilled, (state, action) => {
        state.isLoginLoading = false;
        state.user = action.payload;
        state.token = action.payload.token;
        localStorage.setItem("token", action.payload.token);
        localStorage.setItem("user", JSON.stringify(action.payload));
      })
      .addCase(fetchUserLogin.rejected, (state) => {
        state.isLoginLoading = false;
      });
  },
});

export const { setCredentials, finishLoading, logout } = userSlice.actions;
export default userSlice.reducer;