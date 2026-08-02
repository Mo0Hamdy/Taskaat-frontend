import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchProjects = createAsyncThunk(
  "Projects/fetchAll",
  async (_, { getState, rejectWithValue }) => {
    const token = getState().user.token;
    const res = await fetch("https://e-commerce-backend-nine-olive.vercel.app/api/projects", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const result = await res.json();
    if (!res.ok) {
      return rejectWithValue(result.message);
    }
    return result;
  },
);

const initialState = {
  items: [],
  isLoading: false,
  error: null,
  isCreating: false,
  createError: null,
  currentProject: null,
  isLoadingCurrent: false,
  memberError: null,
  isMemberLoading: false,
};

export const createProject = createAsyncThunk(
  "Projects/create",
  async (data, { getState, rejectWithValue }) => {
    const token = getState().user.token;
    const res = await fetch("https://e-commerce-backend-nine-olive.vercel.app/api/projects", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        title: data.title,
        description: data.description,
      }),
    });
    const result = await res.json();
    if (!res.ok) {
      return rejectWithValue(result.message);
    }
    return result;
  },
);

export const fetchProjectById = createAsyncThunk(
  "Projects/fetchOne",
  async (id, { getState, rejectWithValue }) => {
    const token = getState().user.token;
    const res = await fetch(`https://e-commerce-backend-nine-olive.vercel.app/api/projects/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const result = await res.json();
    if (!res.ok) {
      return rejectWithValue(result.message);
    }
    return result;
  },
);

export const deleteProject = createAsyncThunk(
  "Projects/delete",
  async (id, { getState, rejectWithValue }) => {
    const token = getState().user.token;
    const res = await fetch(`https://e-commerce-backend-nine-olive.vercel.app/api/projects/${id}`, {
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

export const addMember = createAsyncThunk(
  "Projects/addMember",
  async ({ projectId, email }, { getState, rejectWithValue }) => {
    const token = getState().user.token;
    const res = await fetch(
      `https://e-commerce-backend-nine-olive.vercel.app/api/projects/${projectId}/members`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ email }),
      },
    );
    const result = await res.json();
    if (!res.ok) {
      return rejectWithValue(result.message);
    }
    return result;
  },
);

export const removeMember = createAsyncThunk(
  "Projects/removeMember",
  async ({ projectId, userId }, { getState, rejectWithValue }) => {
    const token = getState().user.token;
    const res = await fetch(
      `https://e-commerce-backend-nine-olive.vercel.app/api/projects/${projectId}/members/${userId}`,
      {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      },
    );
    const result = await res.json();
    if (!res.ok) {
      return rejectWithValue(result.message);
    }
    return result;
  },
);

export const projectSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchProjects.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchProjects.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || "Failed to load projects";
      })
      .addCase(createProject.pending, (state) => {
        state.isCreating = true;
        state.createError = null;
      })
      .addCase(createProject.fulfilled, (state, action) => {
        state.isCreating = false;
        state.items.push(action.payload);
      })
      .addCase(createProject.rejected, (state, action) => {
        state.isCreating = false;
        state.createError = action.payload || "Failed to create project";
      })
      .addCase(fetchProjectById.pending, (state) => {
        state.isLoadingCurrent = true;
      })
      .addCase(fetchProjectById.fulfilled, (state, action) => {
        state.isLoadingCurrent = false;
        state.currentProject = action.payload;
      })
      .addCase(fetchProjectById.rejected, (state, action) => {
        state.isLoadingCurrent = false;
        state.error = action.payload;
      })
      .addCase(deleteProject.fulfilled, (state, action) => {
        state.items = state.items.filter((p) => p._id !== action.payload);
      })
      .addCase(deleteProject.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(addMember.pending, (state) => {
        state.isMemberLoading = true;
        state.memberError = null;
      })
      .addCase(addMember.fulfilled, (state, action) => {
        state.isMemberLoading = false;
        state.currentProject = action.payload;
      })
      .addCase(addMember.rejected, (state, action) => {
        state.isMemberLoading = false;
        state.memberError = action.payload;
      })
      .addCase(removeMember.fulfilled, (state, action) => {
        state.currentProject = action.payload;
      });
  },
});

export default projectSlice.reducer;
