import { createSlice } from "@reduxjs/toolkit";

interface IInitialState {
  type: string;
  message: string;
}

const initialState: IInitialState = {
  type: "",
  message: "",
};

const messageSlice = createSlice({
  name: "messageReducer",
  initialState,
  reducers: {
    setMessage: (state, action) => {
      state = action.payload;
      return state;
    },
    resetMessage: () => initialState,
  },
});

export const { setMessage, resetMessage } = messageSlice.actions;
export const messageReducer = messageSlice.reducer;
