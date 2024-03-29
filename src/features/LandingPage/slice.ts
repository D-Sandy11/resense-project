import { createSlice, PayloadAction } from "@reduxjs/toolkit";
interface ILoginDetails {
  isAuthenticated: boolean;
  token: string | number | null;
}

interface ILoginState {
  loginDetails: ILoginDetails;
}

const initialState: ILoginState = {
  loginDetails: {
    isAuthenticated: false,
    token: null,
  },
};

const loginSlice = createSlice({
  name: "login",
  initialState,
  reducers: {
    setLoginDetails: (state, action: PayloadAction<ILoginDetails>) => {
      state.loginDetails = {
        ...action.payload,
        isAuthenticated: true,
        token: action.payload.token,
      };
    },
  },
});

export const { setLoginDetails } = loginSlice.actions;

export const loginReducer = loginSlice.reducer;
