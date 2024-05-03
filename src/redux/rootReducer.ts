import { combineReducers } from "@reduxjs/toolkit";

import { notificationReducer } from "@/shared/Notification/slice";
import { loginReducer } from "@/features/LandingPage/slice";
import loginApi from "@/features/LandingPage/api";
import { appReducer } from "@/features/Dashboard/slice";

const rootReducer = combineReducers({
  login: loginReducer,
  app: appReducer,
  notification: notificationReducer,
  [loginApi.reducerPath]: loginApi.reducer,
});

export default rootReducer;
