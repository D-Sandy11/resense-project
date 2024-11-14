import { createSlice, PayloadAction } from "@reduxjs/toolkit";

import { ISystemConstantsData } from "@/shared/SystemConstant/systemConstant";

export const systemConstantsInitialState = {
  systemConstantsData: {},
  loading: false,
  error: null,
};

const systemConstantsSlice = createSlice({
  name: "systemConstants",
  initialState: systemConstantsInitialState,
  reducers: {
    setSystemConstants: (state, action: PayloadAction<{ systemConstants: ISystemConstantsData }>) => {
      state.systemConstantsData = action.payload?.systemConstants;
    },
  },
});

export const { setSystemConstants } = systemConstantsSlice.actions;

export const systemConstantsReducer = systemConstantsSlice.reducer;
