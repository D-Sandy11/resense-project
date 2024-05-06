import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface IAppInitialState {
  isMenuCollapsed: boolean;
}

const initialState: IAppInitialState = {
  isMenuCollapsed: true,
};

const sidebarSlice = createSlice({
  name: "sidebar",
  initialState,
  reducers: {
    setMenuCollapsed: (state, action: PayloadAction<{ collapsed: boolean }>) => {
      state.isMenuCollapsed = action.payload.collapsed;
    },
  },
});

export const { setMenuCollapsed } = sidebarSlice.actions;

export const sidebarReducer = sidebarSlice.reducer;
