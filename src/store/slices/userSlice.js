import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isAuth: false,
  name: "",
  email: "",
  token: localStorage.getItem("token"),
  role: "",
};

export const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUserData: (state, action) => {
      const { name, email, token, role } = action.payload;
      state.isAuth = true; // Mark user as authenticated
      state.name = name; // Store user's name
      state.email = email; // Store user's email
      state.token = token; // Store token in the state
      state.role = role ? role : "";
      localStorage.setItem("token", token); // Save token to localStorage
    },
    removeUserData: (state) => {
      state.isAuth = false; // Mark user as not authenticated
      state.name = ""; // Clear user's name
      state.email = ""; // Clear user's email
      state.token = null; // Clear the token
      state.role = "";
      localStorage.removeItem("token"); // Remove token from localStorage
    },
  },
});

// use these actions in your components / thunks
export const { setUserData, removeUserData } = userSlice.actions;

export default userSlice.reducer;
