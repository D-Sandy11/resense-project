import { combineReducers } from "@reduxjs/toolkit";

import { notificationReducer } from "@/shared/Notification/slice";
import { loginReducer } from "@/features/LandingPage/slice";
import loginApi from "@/features/LandingPage/api";

const rootReducer = combineReducers({
  login: loginReducer,
  notification: notificationReducer,
  [loginApi.reducerPath]: loginApi.reducer,
});

export default rootReducer;
