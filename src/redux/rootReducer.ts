import { combineReducers } from "@reduxjs/toolkit";

import { notificationReducer } from "@/shared/Notification/slice";
import { loginReducer } from "@/features/LandingPage/slice";
import { sidebarReducer } from "@/shared/CustomSidebar/slice";

import loginApi from "@/features/LandingPage/api";
import adminApi from "@/features/Settings/Admins/api";
import facultyOfStudyApi from "@/features/Settings/AcademicMasters/FacultyOfStudy/api";
import programAdditionalRequirementApi from "@/features/Settings/AcademicMasters/ProgramAdditionalRequirement/api";
import documentsApi from "@/shared/DigitalOceanDocsUtils/api";
import educationalUnitApi from "@/features/Settings/EducationalUnit/api";

const rootReducer = combineReducers({
  login: loginReducer,
  sidebar: sidebarReducer,
  notification: notificationReducer,
  [loginApi.reducerPath]: loginApi.reducer,
  [adminApi.reducerPath]: adminApi.reducer,
  [facultyOfStudyApi.reducerPath]: facultyOfStudyApi.reducer,
  [programAdditionalRequirementApi.reducerPath]: programAdditionalRequirementApi.reducer,
  [documentsApi.reducerPath]: documentsApi.reducer,
  [educationalUnitApi.reducerPath]: educationalUnitApi.reducer,
});

export default rootReducer;
