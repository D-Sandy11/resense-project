import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";

import { CollegeReducer } from "features/college/slice";
import collegeApi from "features/college/api";

const store = configureStore({
  reducer: {
    colleges: CollegeReducer,
    [collegeApi.reducerPath]: collegeApi.reducer,
  },

  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(collegeApi.middleware),
});

setupListeners(store.dispatch);

export default store;
