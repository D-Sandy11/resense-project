import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";

import rootReducer from "./rootReducer";
import loginApi from "@/features/LandingPage/api";
import adminApi from "@/features/Settings/Admins/api";
import documentsApi from "@/shared/DigitalOceanDocsUtils/api";
import session from "@/utils/helpers/session";
import { initialState } from "@/features/LandingPage/slice";

import { LOGGED_IN_USER } from "@/utils/constants/appConstants";

const preloadedState = {
  login: session.getItem(LOGGED_IN_USER) || initialState,
};

const store = configureStore({
  reducer: rootReducer,
  preloadedState,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat([loginApi.middleware, adminApi.middleware, documentsApi.middleware]),
  devTools: true,
});

store.subscribe(() => {
  session.setItem(LOGGED_IN_USER, store.getState().login);
});

setupListeners(store.dispatch);

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;

export default store;
