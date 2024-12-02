/* eslint-disable @typescript-eslint/no-explicit-any */

import employeeApi from "@/features/Employees/EmployeesRecords/api";
import formFieldsApi from "@/features/Employees/EmployeesSettings/FormFields/api";
import appointmentApi from "@/features/Employees/EmployeesSettings/Masters/AppointmentTypes/api";
import designationApi from "@/features/Employees/EmployeesSettings/Masters/Designation/api";
import genderApi from "@/features/Employees/EmployeesSettings/Masters/Genders/api";
import facultyOfStudyApi from "@/features/Settings/AcademicMasters/FacultyOfStudy/api";
import programAdditionalRequirementApi from "@/features/Settings/AcademicMasters/ProgramAdditionalRequirement/api";
import programStructureApi from "@/features/Settings/AcademicMasters/ProgramStructures/api";
import academicYearApi from "@/features/Settings/AcademicYear/api";
import adminApi from "@/features/Settings/Admins/api";
import bankAccountApi from "@/features/Settings/BankAccounts/api";
import departmentsApi from "@/features/Settings/Departments/api";
import educationalUnitApi from "@/features/Settings/EducationalUnit/api";
import universitesInstituteApi from "@/features/Settings/UniversityOrInstitute/api";
import visionMissionDepartmentApi from "@/features/VisionAndMission/DepartmentLevel/api";
import visionMissionuniversityApi from "@/features/VisionAndMission/UniversityInstituteLevel/api";
import documentsApi from "@/shared/DigitalOceanDocsUtils/api";
import termDurationApi from "@/features/Settings/TermDuration/api";
import courseCategoryApi from "@/features/Academics/CourseManagement/CourseMasters/CourseCategory/api";
import electiveSpecializationApi from "@/features/Academics/CourseManagement/CourseMasters/ElectiveSpecialization/api";
import resultToolTypeApi from "@/features/Academics/CourseManagement/CourseMasters/FinalResultToolType/api";
import employeeLoginsApi from "@/features/Employees/EmployeeLogins/api";
import boardOfStudyApi from "@/features/Settings/BoardOfStudies/BoardOfStudy/api";
import approvalApi from "@/features/Settings/ApprovalBasedModule/api";
import questionBankApi from "@/features/Academics/QuestionBank/api";

import toolsApi from "@/features/Academics/EvaluationTools/Tools/api";
import accessRightsApi from "@/shared/AccessRightsTable/api";
import accessRightsEmployeeApi from "@/features/Settings/AccessRights/Employees/api";
import accessRightsPositionsApi from "@/features/Settings/AccessRights/Positions/api";
import userAccessRightsUserTypesApi from "@/features/Settings/AccessRights/UserTypes/api";

import salutationsApi from "@/features/Employees/EmployeesSettings/Masters/Salutations/api";
import maritalStatusApi from "@/features/Employees/EmployeesSettings/Masters/MaritalStatus/api";
import motherTonguesApi from "@/features/Employees/EmployeesSettings/Masters/MotherTongues/api";
import religionsApi from "@/features/Employees/EmployeesSettings/Masters/Religions/api";
import casteCategoriesApi from "@/features/Employees/EmployeesSettings/Masters/CasteCategories/api";
import castesApi from "@/features/Employees/EmployeesSettings/Masters/Castes/api";
import employeeNumberSeriesApi from "@/features/Employees/EmployeesSettings/Masters/EmployeeNumberSeries/api";

import { API_TAG_TYPES } from "@/utils/constants/apiTagTypeConstants";
import generalSessionApi from "@/features/Academics/TimeTable/GeneralSessions/api";
import academicHolidaysApi from "@/features/Academics/TimeTable/AcademicHolidays/api";
import curriculumSchemesApi from "@/features/Academics/ProgramManagement/CurriculumScheme/api";
import minorQualificationTitlesApi from "@/features/Settings/AcademicMasters/MinorQualificationTitles/api";
import dayFormatsApi from "@/features/Academics/TimeTable/DayFormatSettings/api";
import programApi from "@/features/Settings/Programs/api";
import bosProgramApi from "@/features/Settings/BoardOfStudies/BosProgram/api";
import employeeBasicDetailsApi from "@/features/Employees/EmployeesRecords/EmployeeDetails/api";

// TODO: just mismatching single type, if anyone can fix this just do it or we'll fix this after UAT deployment

// import { Middleware, Dispatch, MiddlewareAPI, Action } from "@reduxjs/toolkit";
// import { RootState } from "./store";

// const invalidateCacheMiddleware: Middleware<{}, RootState> =
//   (storeAPI: MiddlewareAPI<Dispatch<Action<string>>, RootState>) =>
//   (next: Dispatch<Action<string>>) =>
//   (action: Action<string>) => {

const {
  EMPLOYEE_LOGINS_API,
  BOARD_OF_STUDY_LIST,
  QUESTION_BANK_LIST,
  TOOLS_API,
  BOARD_OF_STUDY_DROPDOWN,
  QUESTION_BANK_DROPDOWN,
  DIFFICULTY_LEVEL,
  SALUTATIONS,
  MARITAL_STATUS,
  MOTHER_TONGUES,
  RELIGIONS,
  CASTE_CATEGORIES,
  CASTES,
  EMPLOYEE_NUMBER_SERIES,
  GENERAL_SESSION,
  ACADEMIC_HOLIDAYS,
  MINOR_QUAL,
  MINOR_QUAL_LIST,
  DAYFORMAT_SETTINGS,
  EMPLOYEE_BASIC_DETAILS,
} = API_TAG_TYPES;

// Middleware to watch for changes and invalidate cache

const {
  DEPARTMENT,
  UNIVERSITY,
  ACCESS_RIGHTS_LIST,
  CURRICULUM_SCHEMES_API,
  HONORS_API,
  FETCH_CURRICULUM_SCHEMES,
  DESIGNATIONS,
  GENDERS,
} = API_TAG_TYPES;

const invalidateCacheMiddleware = (storeAPI: any) => (next: any) => (action: any) => {
  const result = next(action);

  if (action.type === "login/setClientToken") {
    storeAPI.dispatch(documentsApi.util.invalidateTags(["DocumentsList"]));
    storeAPI.dispatch(educationalUnitApi.util.invalidateTags(["educationalUnitList"]));
    storeAPI.dispatch(facultyOfStudyApi.util.invalidateTags(["facultyOfStudyList"]));
    storeAPI.dispatch(programAdditionalRequirementApi.util.invalidateTags(["ProgramAdditionalRequirementList"]));
    storeAPI.dispatch(employeeApi.util.invalidateTags(["employeeList"]));
    storeAPI.dispatch(employeeApi.util.invalidateTags(["employeeDropdownList"]));
    storeAPI.dispatch(bankAccountApi.util.invalidateTags(["bank_accounts"]));
    storeAPI.dispatch(bankAccountApi.util.invalidateTags(["educationalList"]));
    storeAPI.dispatch(appointmentApi.util.invalidateTags(["appointment"]));
    storeAPI.dispatch(designationApi.util.invalidateTags([DESIGNATIONS]));
    storeAPI.dispatch(genderApi.util.invalidateTags([GENDERS]));
    storeAPI.dispatch(formFieldsApi.util.invalidateTags(["form_fields"]));
    storeAPI.dispatch(programStructureApi.util.invalidateTags(["programStructureList"]));
    storeAPI.dispatch(academicYearApi.util.invalidateTags(["academicList"]));
    storeAPI.dispatch(adminApi.util.invalidateTags(["adminList"]));
    storeAPI.dispatch(departmentsApi.util.invalidateTags(["departmentList"]));
    storeAPI.dispatch(universitesInstituteApi.util.invalidateTags(["organisationList"]));
    storeAPI.dispatch(visionMissionDepartmentApi.util.invalidateTags([DEPARTMENT]));
    storeAPI.dispatch(visionMissionuniversityApi.util.invalidateTags([UNIVERSITY]));
    storeAPI.dispatch(departmentsApi.util.invalidateTags(["deparmentDropdownList"]));
    storeAPI.dispatch(termDurationApi.util.invalidateTags(["termDurationList"]));
    storeAPI.dispatch(courseCategoryApi.util.invalidateTags(["courseCategory"]));
    storeAPI.dispatch(electiveSpecializationApi.util.invalidateTags(["electiveSpecialization"]));
    storeAPI.dispatch(resultToolTypeApi.util.invalidateTags(["resultToolType"]));
    storeAPI.dispatch(employeeLoginsApi.util.invalidateTags([EMPLOYEE_LOGINS_API]));
    storeAPI.dispatch(approvalApi.util.invalidateTags(["approvalList"]));
    storeAPI.dispatch(boardOfStudyApi.util.invalidateTags([BOARD_OF_STUDY_LIST]));
    storeAPI.dispatch(questionBankApi.util.invalidateTags([QUESTION_BANK_LIST]));
    storeAPI.dispatch(questionBankApi.util.invalidateTags([DIFFICULTY_LEVEL]));
    storeAPI.dispatch(toolsApi.util.invalidateTags([TOOLS_API]));
    storeAPI.dispatch(boardOfStudyApi.util.invalidateTags([BOARD_OF_STUDY_DROPDOWN]));
    storeAPI.dispatch(questionBankApi.util.invalidateTags([QUESTION_BANK_DROPDOWN]));

    storeAPI.dispatch(generalSessionApi.util.invalidateTags([GENERAL_SESSION]));
    storeAPI.dispatch(academicHolidaysApi.util.invalidateTags([ACADEMIC_HOLIDAYS]));
    storeAPI.dispatch(dayFormatsApi.util.invalidateTags([DAYFORMAT_SETTINGS]));
    storeAPI.dispatch(dayFormatsApi.util.invalidateTags(["educationalList"]));

    storeAPI.dispatch(accessRightsApi.util.invalidateTags([ACCESS_RIGHTS_LIST]));
    storeAPI.dispatch(accessRightsEmployeeApi.util.invalidateTags(["employeeList"]));
    storeAPI.dispatch(accessRightsEmployeeApi.util.invalidateTags(["employeeDropdownList"]));
    storeAPI.dispatch(accessRightsEmployeeApi.util.invalidateTags(["multipleEmployeeList"]));
    storeAPI.dispatch(accessRightsPositionsApi.util.invalidateTags(["positionsList"]));
    storeAPI.dispatch(userAccessRightsUserTypesApi.util.invalidateTags(["getUserTypesAccessRights"]));
    storeAPI.dispatch(curriculumSchemesApi.util.invalidateTags([CURRICULUM_SCHEMES_API]));
    storeAPI.dispatch(curriculumSchemesApi.util.invalidateTags([HONORS_API]));
    storeAPI.dispatch(curriculumSchemesApi.util.invalidateTags([FETCH_CURRICULUM_SCHEMES]));
    storeAPI.dispatch(minorQualificationTitlesApi.util.invalidateTags([MINOR_QUAL_LIST]));
    storeAPI.dispatch(minorQualificationTitlesApi.util.invalidateTags([MINOR_QUAL]));
    storeAPI.dispatch(questionBankApi.util.invalidateTags([QUESTION_BANK_DROPDOWN]));

    storeAPI.dispatch(salutationsApi.util.invalidateTags([SALUTATIONS]));
    storeAPI.dispatch(maritalStatusApi.util.invalidateTags([MARITAL_STATUS]));
    storeAPI.dispatch(motherTonguesApi.util.invalidateTags([MOTHER_TONGUES]));
    storeAPI.dispatch(religionsApi.util.invalidateTags([RELIGIONS]));
    storeAPI.dispatch(casteCategoriesApi.util.invalidateTags([CASTE_CATEGORIES]));
    storeAPI.dispatch(castesApi.util.invalidateTags([CASTES]));
    storeAPI.dispatch(employeeNumberSeriesApi.util.invalidateTags([EMPLOYEE_NUMBER_SERIES]));
    storeAPI.dispatch(programApi.util.invalidateTags(["programList"]));
    storeAPI.dispatch(bosProgramApi.util.invalidateTags(["bosProgramList"]));
    storeAPI.dispatch(employeeBasicDetailsApi.util.invalidateTags([EMPLOYEE_BASIC_DETAILS]));
  }

  return result;
};

export default invalidateCacheMiddleware;
