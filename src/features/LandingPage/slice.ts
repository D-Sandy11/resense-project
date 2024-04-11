/* eslint-disable @typescript-eslint/no-explicit-any */
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface ILoginState {
  userData: any;
}

const initialState: ILoginState = {
  userData: {
    accesses: {
      all_accounts: [
        {
          uid: "d3744785-f674-4d6a-997b-8a85268b16e1",
          org_uid: "404f6c27-04b0-4b27-9ee6-c5f80e0ffc3a",
          organisation_id: "JOSH",
        },
        {
          uid: "1e24cd93-af86-4881-a5b9-fc5d5de06433",
          org_uid: "cc007136-4da5-4d47-9835-7aacfba8654a",
          organisation_id: "TCS",
        },
      ],
    },
  },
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
