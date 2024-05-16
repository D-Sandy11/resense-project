import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { ILoginState } from "./LandingPage";

export const initialState: ILoginState = {
  data: {
    id: "",
    type: "",
    attributes: {
      name: "",
      uid: "",
      email: "",
      contact: "",
      status: "",
      created_at: "",
      updated_at: "",
      parent_uid: "",
      org_uid: "",
      user_type: "",
      blunode_acc_name: null,
      organisation_name: null,
      organisation_code: null,
    },
  },
  access_count: 0,
  clientToken: "",
  parentToken: "",
};

const loginSlice = createSlice({
  name: "login",
  initialState,
  reducers: {
    setLoggedInUserDetails: (state, action: PayloadAction<{ loggedInUser: ILoginState | undefined }>) => {
      state.data = action.payload.loggedInUser?.data;
      state.access_count = action.payload.loggedInUser?.access_count || 0;
    },
    setClientToken: (state, action: PayloadAction<{ clientToken: string }>) => {
      state.clientToken = action.payload.clientToken;
    },
    setParentToken: (state, action: PayloadAction<{ parentToken: string }>) => {
      state.parentToken = action.payload.parentToken;
    },
    removeClientToken: (state) => {
      delete state.clientToken;
    },
    removeParentToken: (state) => {
      delete state.parentToken;
    },
    removeDataAndAccessCount: (state) => {
      delete state.data;
      delete state.access_count;
    },
    resetLoginReducer: () => {
      return initialState;
    },
  },
});

export const {
  setLoggedInUserDetails,
  setClientToken,
  setParentToken,
  removeClientToken,
  removeParentToken,
  removeDataAndAccessCount,
  resetLoginReducer,
} = loginSlice.actions;

export const loginReducer = loginSlice.reducer;
