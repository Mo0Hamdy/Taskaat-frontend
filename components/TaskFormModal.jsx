"use client";
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { createTask, updateTask } from "@/lib/features/TaskSlice";
import {
  Box,
  Button,
  TextField,
  Typography,
  MenuItem,
  Alert,
  CircularProgress,
} from "@mui/material";

export default function TaskFormModal({ projectId, members, onClose, task }) {
  const dispatch = useAppDispatch();
  const { isCreating, createError } = useAppSelector((state) => state.tasks);
  const isEditMode = Boolean(task);

  const [formData, setFormData] = useState({
    title: task?.title || "",
    description: task?.description || "",
    priority: task?.priority || "medium",
    dueDate: task?.dueDate ? task.dueDate.slice(0, 10) : "",
    assignee: task?.assignee?._id || "",
  });
  const [fieldErrors, setFieldErrors] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setFieldErrors({ ...fieldErrors, [e.target.name]: "" });
  };

  const validate = () => {
    const errors = {};
    if (formData.title.trim().length < 3) {
      errors.title = "Title length must be 3 letters at least";
    }
    if (formData.description.trim().length < 10) {
      errors.description = "Description length must be 10 letters at least";
    }
    if (!formData.dueDate) {
      errors.dueDate = "You have to assign dueDate";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      ...formData,
      assignee: formData.assignee || null,
    };

    try {
      if (isEditMode) {
        await dispatch(updateTask({ id: task._id, data: payload })).unwrap();
      } else {
        await dispatch(createTask({ ...payload, project: projectId })).unwrap();
      }
      onClose();
    } catch (err) {
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-background flex items-center justify-center z-50 p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-surface rounded-xl p-6 w-full max-w-md"
      >
        <Typography
          className="text-text-primary"
          variant="h6"
          fontWeight="bold"
          mb={2}
        >
          {isEditMode ? "Edit task" : "New task"}
        </Typography>

        {createError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {createError}
          </Alert>
        )}

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <TextField
            label="Title"
            name="title"
            fullWidth
            required
            margin="dense"
            value={formData.title}
            onChange={handleChange}
            error={!!fieldErrors.title}
            helperText={fieldErrors.title}
            sx={{
              "& .MuiInputLabel-root": {
                color: "var(--color-text-secondary)",
              },

              "& .MuiOutlinedInput-root": {
                backgroundColor: "var(--color-background)",
                color: "var(--color-text-primary)",

                "& fieldset": {
                  borderColor: "var(--color-border)",
                },

                "&.Mui-focused fieldset": {
                  borderColor: "var(--color-primary)",
                },
              },

              "& .MuiSelect-icon": {
                color: "var(--color-text-secondary)",
              },
            }}
          />
          <TextField
            label="description"
            name="description"
            fullWidth
            required
            multiline
            rows={3}
            margin="dense"
            value={formData.description}
            onChange={handleChange}
            error={!!fieldErrors.description}
            helperText={fieldErrors.description}
            sx={{
              "& .MuiInputLabel-root": {
                color: "var(--color-text-secondary)",
              },

              "& .MuiOutlinedInput-root": {
                backgroundColor: "var(--color-background)",
                color: "var(--color-text-primary)",

                "& fieldset": {
                  borderColor: "var(--color-border)",
                },

                "&.Mui-focused fieldset": {
                  borderColor: "var(--color-primary)",
                },
              },

              "& .MuiSelect-icon": {
                color: "var(--color-text-secondary)",
              },
            }}
          />
          <TextField
            select
            label="priority"
            name="priority"
            fullWidth
            margin="dense"
            value={formData.priority}
            onChange={handleChange}
            sx={{
              "& .MuiInputLabel-root": {
                color: "var(--color-text-secondary)",
              },

              "& .MuiOutlinedInput-root": {
                backgroundColor: "var(--color-background)",
                color: "var(--color-text-secondary)",

                "& fieldset": {
                  borderColor: "var(--color-border)",
                },

                "&.Mui-focused fieldset": {
                  borderColor: "var(--color-primary)",
                },
              },

              "& .MuiSelect-icon": {
                color: "var(--color-text-secondary)",
              },
            }}
          >
            <MenuItem value="low">Low</MenuItem>
            <MenuItem value="medium">Medium</MenuItem>
            <MenuItem value="high">High</MenuItem>
          </TextField>
          <TextField
            label="dueDate"
            name="dueDate"
            type="date"
            fullWidth
            required
            margin="dense"
            slotProps={{ inputLabel: { shrink: true } }}
            value={formData.dueDate}
            onChange={handleChange}
            error={!!fieldErrors.dueDate}
            helperText={fieldErrors.dueDate}
            sx={{
              "& .MuiInputLabel-root": {
                color: "var(--color-text-secondary)",
              },

              "& .MuiOutlinedInput-root": {
                backgroundColor: "var(--color-background)",
                color: "var(--color-text-secondary)",

                "& fieldset": {
                  borderColor: "var(--color-border)",
                },

                "&.Mui-focused fieldset": {
                  borderColor: "var(--color-primary)",
                },
              },

              "& .MuiSelect-icon": {
                color: "var(--color-text-secondary)",
              },
            }}
          />
          <TextField
            select
            label="assignee"
            name="assignee"
            fullWidth
            margin="dense"
            value={formData.assignee}
            onChange={handleChange}
            sx={{
              "& .MuiInputLabel-root": {
                color: "var(--color-text-secondary)",
              },

              "& .MuiOutlinedInput-root": {
                backgroundColor: "var(--color-background)",
                color: "var(--color-text-primary)",

                "& fieldset": {
                  borderColor: "var(--color-border)",
                },

                "&.Mui-focused fieldset": {
                  borderColor: "var(--color-primary)",
                },
              },

              "& .MuiSelect-icon": {
                color: "var(--color-text-secondary)",
              },
            }}
          >
            <MenuItem value="">Unassigned</MenuItem>
            {members.map((member) => (
              <MenuItem key={member._id} value={member._id}>
                {member.userName}
              </MenuItem>
            ))}
          </TextField>

          <Box sx={{ display: "flex", gap: 2, mt: 3 }}>
            <Button
              variant="outlined"
                          fullWidth
                          color="warning"
              onClick={onClose}
              disabled={isCreating}
              sx={{ fontWeight: "bold" }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              fullWidth
              disabled={isCreating}
              sx={{ fontWeight: "bold" }}
            >
              {isCreating ? (
                <CircularProgress size={24} />
              ) : isEditMode ? (
                "Save"
              ) : (
                "Add"
              )}
            </Button>
          </Box>
        </Box>
      </div>
    </div>
  );
}
