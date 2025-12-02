import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  skills: {
    languages: [],
    web: [],
    webFrameworks: [],
    databases: [],
    other: [],
  },
  achievements: [],
  extraCoCurricular: [],
  coreSubjects: [],
};

const extraDetailsSlice = createSlice({
  name: "extraDetails",
  initialState,
  reducers: {
    updateSkills: (state, action) => {
      const { type, index, value } = action.payload;
      if (!state.skills[type]) state.skills[type] = [];
      state.skills[type][index] = value;
    },
    addSkills: (state, action) => {
      const { type } = action.payload;
      if (!state.skills[type]) state.skills[type] = [];
      state.skills[type].push("");
    },
    deleteSkills: (state, action) => {
      const { type, index } = action.payload;
      if (state.skills[type]) state.skills[type].splice(index, 1);
    },
    updateAchievements: (state, action) => {
      const { index, value } = action.payload;
      state.achievements[index] = value;
    },
    addAchievements: (state) => state.achievements.push(""),
    deleteAchievements: (state, action) => state.achievements.splice(action.payload, 1),
    updateExtraCoCurricular: (state, action) => {
      const { index, value } = action.payload;
      state.extraCoCurricular[index] = value;
    },
    addExtraCoCurricular: (state) => state.extraCoCurricular.push(""),
    deleteExtraCoCurricular: (state, action) => state.extraCoCurricular.splice(action.payload, 1),
    updateCoreSubjects: (state, action) => {
      const { index, value } = action.payload;
      state.coreSubjects[index] = value;
    },
    addCoreSubjects: (state) => state.coreSubjects.push(""),
    deleteCoreSubjects: (state, action) => state.coreSubjects.splice(action.payload, 1),
    clearExtraDetails: () => initialState,
  },
});

export const {
  updateSkills,
  addSkills,
  deleteSkills,
  updateAchievements,
  addAchievements,
  deleteAchievements,
  updateExtraCoCurricular,
  addExtraCoCurricular,
  deleteExtraCoCurricular,
  updateCoreSubjects,
  addCoreSubjects,
  deleteCoreSubjects,
  clearExtraDetails
} = extraDetailsSlice.actions;

export const selectExtraDetails = (state) => state.extraDetails;
export default extraDetailsSlice.reducer;
