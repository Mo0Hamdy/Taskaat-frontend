"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { createProject } from "@/lib/features/ProjectSlice";
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  Alert,
  CircularProgress,
} from "@mui/material";

export default function NewProjectPage() {
  const [formData, setFormData] = useState({ title: "", description: "" });
  const [fieldErrors, setFieldErrors] = useState({});
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { isCreating, createError } = useAppSelector((state) => state.projects);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setFieldErrors({ ...fieldErrors, [e.target.name]: "" });
  };

  const validate = () => {
    const errors = {};
    if (formData.title.trim().length < 3) {
      errors.title = "Title should be at least 3 letters";
    }
    if (formData.description.trim().length < 20) {
      errors.description = "Description should be at least 20 letters";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const result = await dispatch(createProject(formData)).unwrap();
      router.push(`/projects/${result._id}`);
    } catch (err) {}
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        px: 2,
        backgroundColor: "rgba(15, 23, 42, 0.7)",
      }}
    >
      <Paper
        elevation={3}
        sx={{ p: 4, width: "100%", maxWidth: 480, backgroundColor: "#1E293B" }}
      >
        <Typography
          variant="h5"
          mb={3}
          fontWeight="bold"
          sx={{ color: "#F8FAFC", fontWeight: "600", fontSize: "32px" }}
        >
          New Project
        </Typography>

        {createError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {createError}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <TextField
            label="Project Title"
            name="title"
            fullWidth
            required
            margin="normal"
            value={formData.title}
            onChange={handleChange}
            error={!!fieldErrors.title}
            helperText={fieldErrors.title}
            sx={{
              "& .MuiInputLabel-root": {
                color: "#94A3B8",
              },

              "& .MuiInputLabel-root.Mui-focused": {
                color: "#3B82F6",
              },

              "& .MuiOutlinedInput-root": {
                backgroundColor: "#0F172A",
                color: "#fff",

                "& fieldset": {
                  borderColor: "#475569",
                },

                "&:hover fieldset": {
                  borderColor: "#64748B",
                },

                "&.Mui-focused fieldset": {
                  borderColor: "#3B82F6",
                },

                "& input::placeholder": {
                  color: "#94A3B8",
                  opacity: 1,
                },
              },
            }}
          />
          <TextField
            label="Project Description"
            name="description"
            fullWidth
            required
            multiline
            rows={4}
            margin="normal"
            value={formData.description}
            onChange={handleChange}
            error={!!fieldErrors.description}
            sx={{
              "& .MuiInputLabel-root": {
                color: "#94A3B8",
              },

              "& .MuiInputLabel-root.Mui-focused": {
                color: "#3B82F6",
              },

              "& .MuiOutlinedInput-root": {
                backgroundColor: "#0F172A",
                color: "#fff",

                "& fieldset": {
                  borderColor: "#475569",
                },

                "&:hover fieldset": {
                  borderColor: "#64748B",
                },

                "&.Mui-focused fieldset": {
                  borderColor: "#3B82F6",
                },

                "& input::placeholder": {
                  color: "#94A3B8",
                  opacity: 1,
                },
              },
            }}
            helperText={
              fieldErrors.description || `${formData.description.length}/200`
            }
          />

          <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
            <Button
              variant="outlined"
              fullWidth
              onClick={() => router.push("/projects")}
              disabled={isCreating}
              sx={{
                backgroundColor: "transparent",
                  border: "1px solid #475569",
                borderRadius:"16px",
                color: "#F8FAFC",
                "&:hover": {
                  backgroundColor: "#334155",
                },
              }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={isCreating}
              sx={{
                backgroundColor: "#3B82F6",
                  color: "white",
                borderRadius:"16px",
                "&:hover": {
                  backgroundColor: "#2563EB",
                },
              }}
            >
              {isCreating ? <CircularProgress size={24} /> : "Create"}
            </Button>
          </Box>
        </Box>
      </Paper>
    </Box>
  );
}
