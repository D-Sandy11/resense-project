import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ILoginState } from "./LandingPage";

const initialState: ILoginState = {
  user: {
    name: "",
    uid: "",
    email: "",
    contact: "",
    status: false,
    created_at: "",
    updated_at: "",
    parent_uid: "",
    org_uid: "",
    userType: "",
    organisation_name: "",
    organisation_code: "",
  },
};

const loginSlice = createSlice({
  name: "login",
  initialState,
  reducers: {
    setLoggedInUserDetails: (state, action: PayloadAction<ILoginState>) => {
      state.user = action.payload.user;
    },
  },
});

export const { setLoggedInUserDetails } = loginSlice.actions;

export const loginReducer = loginSlice.reducer;
