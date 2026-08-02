import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./features/FormSlice";
import projectReducer from "./features/ProjectSlice";
import taskReducer from "./features/TaskSlice";
export const makeStore = () => {
  return configureStore({
    reducer: {
      user: userReducer,
      projects: projectReducer,
      tasks: taskReducer,
    },
  });
};
