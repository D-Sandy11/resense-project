import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface IAppInitialState {
  isMenuCollapsed: boolean;
}

const initialState: IAppInitialState = {
  isMenuCollapsed: true,
};

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    setMenuCollapsed: (state, action: PayloadAction<{ collapsed: boolean }>) => {
      state.isMenuCollapsed = action.payload.collapsed;
    },
  },
});

export const { setMenuCollapsed } = appSlice.actions;

export const appReducer = appSlice.reducer;
