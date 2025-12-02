import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

const experienceSlice = createSlice({
  name: "experience",
  initialState,
  reducers: {
    updateExperience: (state, action) => {
      const { index, field, value } = action.payload;
      if (state[index]) {
        state[index] = { ...state[index], [field]: value };
      }
    },
    addExperience: (state, action) => {
      // Optional: allow adding a custom experience object
      state.push(action.payload || { role: "", institute: "", start_date: "", end_date: "", desc: "" });
    },
    deleteExperience: (state, action) => {
      if (state[action.payload] !== undefined) {
        state.splice(action.payload, 1);
      }
    },
    clearExperience: () => initialState,
  },
});

export const { updateExperience, addExperience, deleteExperience, clearExperience } = experienceSlice.actions;
export const selectExperience = (state) => state.experience;
export default experienceSlice.reducer;
