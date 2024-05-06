import { combineReducers } from "@reduxjs/toolkit";

import { notificationReducer } from "@/shared/Notification/slice";
import { loginReducer } from "@/features/LandingPage/slice";
import loginApi from "@/features/LandingPage/api";
import { sidebarReducer } from "@/shared/CustomSidebar/slice";

const rootReducer = combineReducers({
  login: loginReducer,
  sidebar: sidebarReducer,
  notification: notificationReducer,
  [loginApi.reducerPath]: loginApi.reducer,
});

export default rootReducer;
