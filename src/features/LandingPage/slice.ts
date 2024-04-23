import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ILoginState } from "./LandingPage";

const initialState: ILoginState = {
  user: {
    id: 0,
    name: "",
    uid: "",
    email: "",
    contact: "",
    status: false,
    created_at: "",
    updated_at: "",
    org_uid: "",
    parent_uid: "",
    invitation_expire_at: null,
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
