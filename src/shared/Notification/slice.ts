import { createSlice } from "@reduxjs/toolkit";

interface IInitialState {
  type: string;
  message: string;
}

const initialState: IInitialState = {
  type: "",
  message: "",
};

const notificationSlice = createSlice({
  name: "notificationReducer",
  initialState,
  reducers: {
    setNotification: (state, action) => {
      state = action.payload;
      return state;
    },
    resetNotification: () => initialState,
  },
});

export const { setNotification, resetNotification } = notificationSlice.actions;
export const notificationReducer = notificationSlice.reducer;
