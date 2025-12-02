// projectSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

const projectSlice = createSlice({
  name: "project",
  initialState,
  reducers: {
    updateProject: (state, action) => {
      const { index, field, value } = action.payload;
      if (state[index]) {
        state[index][field] = value;
      }
    },
    addProject: (state) => {
      state.push({ title: "", description: "", link: "", techStack: "" });
    },
    deleteProject: (state, action) => {
      state.splice(action.payload, 1); // direct mutation with Immer
    },
    clearProjects: (state) => {
      state.length = 0; // clears array while keeping reference
    },
  },
});

export const { updateProject, addProject, deleteProject, clearProjects } = projectSlice.actions;
export const selectProject = (state) => state.project;
export default projectSlice.reducer;
