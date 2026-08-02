import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchTasks = createAsyncThunk(
  "Tasks/fetchAll",
  async (projectId, { getState, rejectWithValue }) => {
    const token = getState().user.token;
    const res = await fetch(
      `https://e-commerce-backend-nine-olive.vercel.app/api/tasks?project=${projectId}`,
      { headers: { Authorization: `Bearer ${token}` } },
    );
    const result = await res.json();
    if (!res.ok) {
      return rejectWithValue(result.message);
    }
    return result;
  },
);

export const createTask = createAsyncThunk(
  "Tasks/create",
  async (data, { getState, rejectWithValue }) => {
    const token = getState().user.token;
    const res = await fetch("https://e-commerce-backend-nine-olive.vercel.app/api/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    const result = await res.json();
    if (!res.ok) {
      return rejectWithValue(result.message);
    }
    return result;
  },
);

export const updateTaskStatus = createAsyncThunk(
  "Tasks/updateStatus",
  async ({ id, status }, { getState, rejectWithValue }) => {
    const token = getState().user.token;
    const res = await fetch(`https://e-commerce-backend-nine-olive.vercel.app/api/tasks/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    });
    const result = await res.json();
    if (!res.ok) {
      return rejectWithValue(result.message);
    }
    return result;
  },
);

export const updateTask = createAsyncThunk(
  "Tasks/update",
  async ({ id, data }, { getState, rejectWithValue }) => {
    const token = getState().user.token;
    const res = await fetch(`https://e-commerce-backend-nine-olive.vercel.app/api/tasks/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    });
    const result = await res.json();
    if (!res.ok) {
      return rejectWithValue(result.message);
    }
    return result;
  },
);

export const deleteTask = createAsyncThunk(
  "Tasks/delete",
  async (id, { getState, rejectWithValue }) => {
    const token = getState().user.token;
    const res = await fetch(`https://e-commerce-backend-nine-olive.vercel.app/api/tasks/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    const result = await res.json();
    if (!res.ok) {
      return rejectWithValue(result.message);
    }
    return id;
  },
);

const initialState = {
  items: [],
  isLoading: false,
  error: null,
  isCreating: false,
  createError: null,
};

const taskSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(createTask.pending, (state) => {
        state.isCreating = true;
        state.createError = null;
      })
      .addCase(createTask.fulfilled, (state, action) => {
        state.isCreating = false;
        state.items.push(action.payload);
      })
      .addCase(createTask.rejected, (state, action) => {
        state.isCreating = false;
        state.createError = action.payload;
      })
      .addCase(updateTaskStatus.fulfilled, (state, action) => {
        const index = state.items.findIndex(
          (t) => t._id === action.payload._id,
        );
        if (index !== -1) state.items[index] = action.payload;
      })
      .addCase(updateTask.fulfilled, (state, action) => {
        const index = state.items.findIndex(
          (t) => t._id === action.payload._id,
        );
        if (index !== -1) state.items[index] = action.payload;
      })
      .addCase(updateTask.rejected, (state, action) => {
        state.createError = action.payload;
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.items = state.items.filter((t) => t._id !== action.payload);
      });
  },
});

export default taskSlice.reducer;
