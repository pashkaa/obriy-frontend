import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  middleName?: string;
  phone: string;
  city?: string;
  birthDate?: string | Date;
  avatar?: string;
  email?: string;
  gender?: string;
  chronicDiseases?: string[];
  allergies?: string[];
  medications?: string[];
}

interface AuthState {
  token: string | null;
  user: User | null;
  loggedIn: boolean;
}

const initialState: AuthState = {
  token: localStorage.getItem("token") || null,
  user: localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user")!)
    : null,
  loggedIn: !!localStorage.getItem("token"),
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (
      state,
      action: PayloadAction<{ token: string; user: User }>
    ) => {
      console.log(action.payload);

      state.token = action.payload.token;
      state.user = action.payload.user;
      state.loggedIn = true;
      localStorage.setItem("token", action.payload.token);
      localStorage.setItem("user", JSON.stringify(action.payload.user));
    },
    logout: (state) => {
      state.token = null;
      state.user = null;
      state.loggedIn = false;
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
