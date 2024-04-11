/* eslint-disable @typescript-eslint/no-explicit-any */
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ILoginState {
  userData: any;
}

const initialState: ILoginState = {
  userData: {},
};

const loginSlice = createSlice({
  name: "login",
  initialState,
  reducers: {
    setLoginDetails: (state, action: PayloadAction<any>) => {
      state.userData = action.payload;
    },
  },
});

export const { setLoginDetails } = loginSlice.actions;

export const loginReducer = loginSlice.reducer;
