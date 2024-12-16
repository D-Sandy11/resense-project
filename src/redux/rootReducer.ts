import { combineReducers } from "@reduxjs/toolkit";

import { notificationReducer } from "@/shared/Notification/slice";
import { messageReducer } from "@/shared/Message/slice";
import { loginReducer } from "@/features/LandingPage/slice";
import loginApi from "@/features/LandingPage/api";
import bankAccountApi from "@/features/Settings/BankAccounts/api";
import { sidebarReducer } from "@/shared/CustomSidebar/slice";
import { toolsReducer } from "@/features/Academics/EvaluationTools/Tools/slice";

import adminApi from "@/features/Settings/Admins/api";
import facultyOfStudyApi from "@/features/Settings/AcademicMasters/FacultyOfStudy/api";
import programStructureApi from "@/features/Settings/AcademicMasters/ProgramStructures/api";
import programAdditionalRequirementApi from "@/features/Settings/AcademicMasters/ProgramAdditionalRequirement/api";
import documentsApi from "@/shared/DigitalOceanDocsUtils/api";
import educationalUnitApi from "@/features/Settings/EducationalUnit/api";
import departmentsApi from "@/features/Settings/Departments/api";
import genderApi from "@/features/Employees/EmployeesSettings/Masters/Genders/api";
import appointmentApi from "@/features/Employees/EmployeesSettings/Masters/AppointmentTypes/api";
import designationApi from "@/features/Employees/EmployeesSettings/Masters/Designation/api";
import universitesInstituteApi from "@/features/Settings/UniversityOrInstitute/api";
import termDurationApi from "@/features/Settings/TermDuration/api";
import formFieldsApi from "@/features/Employees/EmployeesSettings/FormFields/api";
import visionMissionuniversityApi from "@/features/VisionAndMission/UniversityInstituteLevel/api";
import visionMissionDepartmentApi from "@/features/VisionAndMission/DepartmentLevel/api";
import academicYearApi from "@/features/Settings/AcademicYear/api";
import employeeApi from "@/features/Employees/EmployeesRecords/api";
import erpCoordinatorsApi from "@/features/Settings/ErpCoordinator/api";
import courseCategoryApi from "@/features/Academics/CourseManagement/CourseMasters/CourseCategory/api";
import electiveSpecializationApi from "@/features/Academics/CourseManagement/CourseMasters/ElectiveSpecialization/api";
import resultToolTypeApi from "@/features/Academics/CourseManagement/CourseMasters/FinalResultToolType/api";
import employeeLoginsApi from "@/features/Employees/EmployeeLogins/api";
import boardOfStudyApi from "@/features/Settings/BoardOfStudies/BoardOfStudy/api";
import approvalApi from "@/features/Settings/ApprovalBasedModule/api";
import programApi from "@/features/Settings/Programs/api";
import questionBankApi from "@/features/Academics/QuestionBank/api";
import toolsApi from "@/features/Academics/EvaluationTools/Tools/api";
import userAccessRightsUserTypesApi from "@/features/Settings/AccessRights/UserTypes/api";
import accessRightsPositionsApi from "@/features/Settings/AccessRights/Positions/api";
import accessRightsEmployeeApi from "@/features/Settings/AccessRights/Employees/api";
import accessRightsApi from "@/shared/AccessRightsTable/api";
import generalSessionApi from "@/features/Academics/TimeTable/GeneralSessions/api";
import curriculumSchemesApi from "@/features/Academics/ProgramManagement/CurriculumScheme/api";
import minorQualificationTitlesApi from "@/features/Settings/AcademicMasters/MinorQualificationTitles/api";
import batchSchemeMappingApi from "@/features/Academics/ProgramManagement/BatchSchemeMapping/api";

import salutationsApi from "@/features/Employees/EmployeesSettings/Masters/Salutations/api";
import maritalStatusApi from "@/features/Employees/EmployeesSettings/Masters/MaritalStatus/api";
import motherTonguesApi from "@/features/Employees/EmployeesSettings/Masters/MotherTongues/api";
import religionsApi from "@/features/Employees/EmployeesSettings/Masters/Religions/api";
import casteCategoriesApi from "@/features/Employees/EmployeesSettings/Masters/CasteCategories/api";
import castesApi from "@/features/Employees/EmployeesSettings/Masters/Castes/api";
import employeeNumberSeriesApi from "@/features/Employees/EmployeesSettings/Masters/EmployeeNumberSeries/api";
import academicHolidaysApi from "@/features/Academics/TimeTable/AcademicHolidays/api";
import bosProgramApi from "@/features/Settings/BoardOfStudies/BosProgram/api";
import systemConstantsApi from "@/shared/SystemConstant/api";
import employeeBasicDetailsApi from "@/features/Employees/EmployeesRecords/EmployeeDetails/api";
import { systemConstantsReducer } from "@/shared/SystemConstant/slice";
import dayFormatsApi from "@/features/Academics/TimeTable/DayFormatSettings/api";

const rootReducer = combineReducers({
  login: loginReducer,
  sidebar: sidebarReducer,
  notification: notificationReducer,
  message: messageReducer,
  tools: toolsReducer,
  systemConstants: systemConstantsReducer,
  [loginApi.reducerPath]: loginApi.reducer,
  [adminApi.reducerPath]: adminApi.reducer,
  [bankAccountApi.reducerPath]: bankAccountApi.reducer,
  [facultyOfStudyApi.reducerPath]: facultyOfStudyApi.reducer,
  [programStructureApi.reducerPath]: programStructureApi.reducer,
  [programAdditionalRequirementApi.reducerPath]: programAdditionalRequirementApi.reducer,
  [documentsApi.reducerPath]: documentsApi.reducer,
  [educationalUnitApi.reducerPath]: educationalUnitApi.reducer,
  [departmentsApi.reducerPath]: departmentsApi.reducer,
  [genderApi.reducerPath]: genderApi.reducer,
  [appointmentApi.reducerPath]: appointmentApi.reducer,
  [designationApi.reducerPath]: designationApi.reducer,
  [academicYearApi.reducerPath]: academicYearApi.reducer,
  [universitesInstituteApi.reducerPath]: universitesInstituteApi.reducer,
  [termDurationApi.reducerPath]: termDurationApi.reducer,
  [formFieldsApi.reducerPath]: formFieldsApi.reducer,
  [visionMissionuniversityApi.reducerPath]: visionMissionuniversityApi.reducer,
  [visionMissionDepartmentApi.reducerPath]: visionMissionDepartmentApi.reducer,
  [employeeApi.reducerPath]: employeeApi.reducer,
  [erpCoordinatorsApi.reducerPath]: erpCoordinatorsApi.reducer,
  [courseCategoryApi.reducerPath]: courseCategoryApi.reducer,
  [electiveSpecializationApi.reducerPath]: electiveSpecializationApi.reducer,
  [resultToolTypeApi.reducerPath]: resultToolTypeApi.reducer,
  [employeeLoginsApi.reducerPath]: employeeLoginsApi.reducer,
  [boardOfStudyApi.reducerPath]: boardOfStudyApi.reducer,
  [approvalApi.reducerPath]: approvalApi.reducer,
  [programApi.reducerPath]: programApi.reducer,
  [questionBankApi.reducerPath]: questionBankApi.reducer,
  [toolsApi.reducerPath]: toolsApi.reducer,
  [userAccessRightsUserTypesApi.reducerPath]: userAccessRightsUserTypesApi.reducer,
  [accessRightsPositionsApi.reducerPath]: accessRightsPositionsApi.reducer,
  [accessRightsEmployeeApi.reducerPath]: accessRightsEmployeeApi.reducer,
  [accessRightsApi.reducerPath]: accessRightsApi.reducer,
  [generalSessionApi.reducerPath]: generalSessionApi.reducer,
  [academicHolidaysApi.reducerPath]: academicHolidaysApi.reducer,
  [dayFormatsApi.reducerPath]: dayFormatsApi.reducer,
  [curriculumSchemesApi.reducerPath]: curriculumSchemesApi.reducer,
  [minorQualificationTitlesApi.reducerPath]: minorQualificationTitlesApi.reducer,
  [salutationsApi.reducerPath]: salutationsApi.reducer,
  [maritalStatusApi.reducerPath]: maritalStatusApi.reducer,
  [motherTonguesApi.reducerPath]: motherTonguesApi.reducer,
  [religionsApi.reducerPath]: religionsApi.reducer,
  [casteCategoriesApi.reducerPath]: casteCategoriesApi.reducer,
  [castesApi.reducerPath]: castesApi.reducer,
  [employeeNumberSeriesApi.reducerPath]: employeeNumberSeriesApi.reducer,
  [batchSchemeMappingApi.reducerPath]: batchSchemeMappingApi.reducer,
  [bosProgramApi.reducerPath]: bosProgramApi.reducer,
  [systemConstantsApi.reducerPath]: systemConstantsApi.reducer,
  [employeeBasicDetailsApi.reducerPath]: employeeBasicDetailsApi.reducer,
});

export default rootReducer;
