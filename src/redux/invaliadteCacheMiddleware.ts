/* eslint-disable @typescript-eslint/no-explicit-any */

import employeeApi from "@/features/Employees/EmployeesRecords/api";
import facultyOfStudyApi from "@/features/Settings/AcademicMasters/FacultyOfStudy/api";
import programAdditionalRequirementApi from "@/features/Settings/AcademicMasters/ProgramAdditionalRequirement/api";
import educationalUnitApi from "@/features/Settings/EducationalUnit/api";
import documentsApi from "@/shared/DigitalOceanDocsUtils/api";

// TODO: just mismatching single type, if anyone can fix this just do it or we'll fix this after UAT deployment

// import { Middleware, Dispatch, MiddlewareAPI, Action } from "@reduxjs/toolkit";
// import { RootState } from "./store";

// const invalidateCacheMiddleware: Middleware<{}, RootState> =
//   (storeAPI: MiddlewareAPI<Dispatch<Action<string>>, RootState>) =>
//   (next: Dispatch<Action<string>>) =>
//   (action: Action<string>) => {

// Middleware to watch for changes and invalidate cache
const invalidateCacheMiddleware = (storeAPI: any) => (next: any) => (action: any) => {
  const result = next(action);

  if (action.type === "login/setClientToken") {
    storeAPI.dispatch(documentsApi.util.invalidateTags(["documentsList"]));
    storeAPI.dispatch(educationalUnitApi.util.invalidateTags(["educationalUnitList"]));
    storeAPI.dispatch(facultyOfStudyApi.util.invalidateTags(["facultyOfStudyList"]));
    storeAPI.dispatch(programAdditionalRequirementApi.util.invalidateTags(["ProgramAdditionalRequirementList"]));
    storeAPI.dispatch(employeeApi.util.invalidateTags(["employeeList"]));
  }

  return result;
};

export default invalidateCacheMiddleware;
