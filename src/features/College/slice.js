import { createSlice } from "@reduxjs/toolkit";

const collegeSlice = createSlice({
  name: "college",
  initialState: {
    List: [],
    details: {},
  },
  reducers: {
    resetColleges: (state, action) => {
      state.colleges = [];
    },
    resetCollege: (state, action) => {
      state.college = {};
    },
    
  },
  selectors: {
    selectColleges: (state) => state.college,
    selectCollege: (state) => state.college,

  },
});

export const { resetCollege, resetColleges  } = collegeSlice.actions;

export const { selectCollege, selectColleges } = collegeSlice.selectors;

export const CollegeReducer = collegeSlice.reducer;
