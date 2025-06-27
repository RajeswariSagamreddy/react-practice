import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

export const coursesSlice = createSlice({
  name: "courses",
  initialState,
  reducers: {
    setCourses: (state, action) => {
      return action.payload;
    },
    saveCourse: (state, action) => {
      state.push(action.payload);
    },
    deleteCourse: (state, action) => {
      return state.filter((course) => course.id !== action.payload); // Remove course with matching ID
    },
    updateCourse: (state, action) => {
      const updatedCourse = action.payload; // The updated course object
      const index = state.findIndex((course) => course.id === updatedCourse.id);

      if (index !== -1) {
        // Update the course at the found index
        state[index] = updatedCourse;
      }
    },
  },
});

// use these actions in your components / thunks
export const { setCourses, saveCourse, deleteCourse, updateCourse } =
  coursesSlice.actions;

export default coursesSlice.reducer;
