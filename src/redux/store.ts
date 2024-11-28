import { configureStore } from "@reduxjs/toolkit";
import { setupListeners } from "@reduxjs/toolkit/query";

import rootReducer from "@/redux/rootReducer";
import invalidateCacheMiddleware from "@/redux/invaliadteCacheMiddleware";

import loginApi from "@/features/LandingPage/api";
import adminApi from "@/features/Settings/Admins/api";
import facultyOfStudyApi from "@/features/Settings/AcademicMasters/FacultyOfStudy/api";
import programStructureApi from "@/features/Settings/AcademicMasters/ProgramStructures/api";
import programAdditionalRequirementApi from "@/features/Settings/AcademicMasters/ProgramAdditionalRequirement/api";
import documentsApi from "@/shared/DigitalOceanDocsUtils/api";
import educationalUnitApi from "@/features/Settings/EducationalUnit/api";
import bankAccountApi from "@/features/Settings/BankAccounts/api";
import genderApi from "@/features/Employees/EmployeesSettings/Masters/Genders/api";
import appointmentApi from "@/features/Employees/EmployeesSettings/Masters/AppointmentTypes/api";
import designationApi from "@/features/Employees/EmployeesSettings/Masters/Designation/api";
import universitesInstituteApi from "@/features/Settings/UniversityOrInstitute/api";
import termDurationApi from "@/features/Settings/TermDuration/api";
import academicYearApi from "@/features/Settings/AcademicYear/api";
import departmentsApi from "@/features/Settings/Departments/api";
import formFieldsApi from "@/features/Employees/EmployeesSettings/FormFields/api";
import visionMissionuniversityApi from "@/features/VisionAndMission/UniversityInstituteLevel/api";
import visionMissionDepartmentApi from "@/features/VisionAndMission/DepartmentLevel/api";
import courseCategoryApi from "@/features/Academics/CourseManagement/CourseMasters/CourseCategory/api";
import electiveSpecializationApi from "@/features/Academics/CourseManagement/CourseMasters/ElectiveSpecialization/api";
import resultToolTypeApi from "@/features/Academics/CourseManagement/CourseMasters/FinalResultToolType/api";
import employeeLoginsApi from "@/features/Employees/EmployeeLogins/api";
import boardOfStudyApi from "@/features/Settings/BoardOfStudies/BoardOfStudy/api";
import approvalApi from "@/features/Settings/ApprovalBasedModule/api";
import programApi from "@/features/Settings/Programs/api";

import employeeApi from "@/features/Employees/EmployeesRecords/api";
import erpCoordinatorsApi from "@/features/Settings/ErpCoordinator/api";
import questionBankApi from "@/features/Academics/QuestionBank/api";
import userAccessRightsUserTypesApi from "@/features/Settings/AccessRights/UserTypes/api";
import accessRightsPositionsApi from "@/features/Settings/AccessRights/Positions/api";
import accessRightsEmployeeApi from "@/features/Settings/AccessRights/Employees/api";

import { initialState } from "@/features/LandingPage/slice";
import local from "@/utils/helpers/local";

import { LOGGED_IN_USER } from "@/utils/constants/appConstants";
import toolsApi from "@/features/Academics/EvaluationTools/Tools/api";
import accessRightsApi from "@/shared/AccessRightsTable/api";
import salutationsApi from "@/features/Employees/EmployeesSettings/Masters/Salutations/api";
import maritalStatusApi from "@/features/Employees/EmployeesSettings/Masters/MaritalStatus/api";
import motherTonguesApi from "@/features/Employees/EmployeesSettings/Masters/MotherTongues/api";
import religionsApi from "@/features/Employees/EmployeesSettings/Masters/Religions/api";
import casteCategoriesApi from "@/features/Employees/EmployeesSettings/Masters/CasteCategories/api";
import castesApi from "@/features/Employees/EmployeesSettings/Masters/Castes/api";
import employeeNumberSeriesApi from "@/features/Employees/EmployeesSettings/Masters/EmployeeNumberSeries/api";
import academicHolidaysApi from "@/features/Academics/TimeTable/AcademicHolidays/api";
import generalSessionApi from "@/features/Academics/TimeTable/GeneralSessions/api";
import curriculumSchemesApi from "@/features/Academics/ProgramManagement/CurriculumScheme/api";
import minorQualificationTitlesApi from "@/features/Settings/AcademicMasters/MinorQualificationTitles/api";
import batchSchemeMappingApi from "@/features/Academics/ProgramManagement/BatchSchemeMapping/api";
import bosProgramApi from "@/features/Settings/BoardOfStudies/BosProgram/api";
import systemConstantsApi from "@/shared/SystemConstant/api";
import dayFormatsApi from "@/features/Academics/TimeTable/DayFormatSettings/api";
import employeeBasicDetailsApi from "@/features/Employees/EmployeesRecords/EmployeeDetails/api";

const preloadedState = {
  login: local.getItem(LOGGED_IN_USER) || initialState,
};

const store = configureStore({
  reducer: rootReducer,
  preloadedState,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat([
      loginApi.middleware,
      invalidateCacheMiddleware,
      adminApi.middleware,
      documentsApi.middleware,
      bankAccountApi.middleware,
      facultyOfStudyApi.middleware,
      programStructureApi.middleware,
      programAdditionalRequirementApi.middleware,
      educationalUnitApi.middleware,
      departmentsApi.middleware,
      genderApi.middleware,
      appointmentApi.middleware,
      designationApi.middleware,
      academicYearApi.middleware,
      universitesInstituteApi.middleware,
      termDurationApi.middleware,
      formFieldsApi.middleware,
      visionMissionuniversityApi.middleware,
      visionMissionDepartmentApi.middleware,
      employeeApi.middleware,
      erpCoordinatorsApi.middleware,
      courseCategoryApi.middleware,
      electiveSpecializationApi.middleware,
      resultToolTypeApi.middleware,
      employeeLoginsApi.middleware,
      boardOfStudyApi.middleware,
      approvalApi.middleware,
      programApi.middleware,
      questionBankApi.middleware,
      toolsApi.middleware,
      programApi.middleware,
      adminApi.middleware,
      documentsApi.middleware,
      erpCoordinatorsApi.middleware,
      userAccessRightsUserTypesApi.middleware,
      accessRightsPositionsApi.middleware,
      accessRightsEmployeeApi.middleware,
      accessRightsApi.middleware,
      programApi.middleware,
      questionBankApi.middleware,
      toolsApi.middleware,
      curriculumSchemesApi.middleware,
      minorQualificationTitlesApi.middleware,
      salutationsApi.middleware,
      maritalStatusApi.middleware,
      motherTonguesApi.middleware,
      religionsApi.middleware,
      casteCategoriesApi.middleware,
      castesApi.middleware,
      employeeNumberSeriesApi.middleware,
      generalSessionApi.middleware,
      academicHolidaysApi.middleware,
      dayFormatsApi.middleware,
      curriculumSchemesApi.middleware,
      minorQualificationTitlesApi.middleware,
      batchSchemeMappingApi.middleware,
      bosProgramApi.middleware,
      systemConstantsApi.middleware,
      employeeBasicDetailsApi.middleware,
    ]),
  devTools: true,
});

store.subscribe(() => {
  local.setItem(LOGGED_IN_USER, store.getState().login);
});

setupListeners(store.dispatch);

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;

export default store;
