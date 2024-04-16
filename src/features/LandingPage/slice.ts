import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface IInvitationDetails {
  isInvitationValid: boolean;
  message: string;
  email: string;
}
interface ILoginState {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  userData: any;
  invitationDetails: IInvitationDetails;
}

const initialState: ILoginState = {
  userData: {
    accesses: {
      all_accounts: [
        {
          uid: "3631ef1b-4ace-4b73-8ada-de3bda5db573",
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
  invitationDetails: {
    isInvitationValid: false,
    message: "",
    email: "",
  },
};

const loginSlice = createSlice({
  name: "login",
  initialState,
  reducers: {
    setLoginDetails: (state, action: PayloadAction<unknown>) => {
      state.userData = action.payload;
    },
    setInvitationDetails: (state, action: PayloadAction<IInvitationDetails>) => {
      state.invitationDetails.isInvitationValid = action.payload.isInvitationValid;
      state.invitationDetails.message = action.payload.message;
      state.invitationDetails.email = action.payload.email;
    },
  },
});

export const { setLoginDetails, setInvitationDetails } = loginSlice.actions;

export const loginReducer = loginSlice.reducer;
