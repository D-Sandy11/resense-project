export const ROUTES = {
  LANDING_PAGE: "/login",
  NOT_FOUND: "/not-found",
  UNDER_DEVELOPMENT_PAGE: "/under-development-page",
  ACCESS_LIST: "/access-list",
  INVALID_INVITATION: "/invalid-invitation",
  DASHBOARD: "/dashboard",
  SETTINGS: "/settings",
  EMPLOYEES: "/employees",
  VISION_AND_MISSION: "/vision-and-mission",
  ACADEMICS: "/academics",
};

export const SETTINGS_ROUTES = {
  //university or institute
  UNI_INSTITUTE_DETAILS: "university-institute-details" + "/*",
  UNI_INST_BASIC_DETAILS: "basic-details",
  UNI_INST_BLUNODE_DETAILS: "blunode-details",

  //academic year
  ACADEMIC_YEARS_DETAILS: "academic-years-details",

  //admin
  ADMINS: "admins",

  //academic masters
  ACADEMIC_MASTERS_DETAILS: "academic-masters-details" + "/*",
  FACULTY_OF_STUDY: "faculty-of-studies",
  PROGRAM_STRUCTURE: "program-structure",
  PROGRAM_ADDITIONAL_REQUIREMENT: "program-additional-requirements",
  MINOR_QUALIFICATION_TITLES: "minor-qualification-titles",
  //term duration
  TERM_DURATION: "term-duration" + "/*",
  CAMPUSES: "campuses",

  // erp coordinator
  ERP_COORDINATOR: "erp-coordinator/*",

  //Departments
  DEPARTMENTS: "departments/*",
  ACADEMIC_DEPARTMENT: "academic-departments/*",
  NON_ACADEMIC_DEPARTMENT: "non-academic-departments/*",
  ACTIVE_DEPARTMENTS: "active-Departments",
  CLOSED_DEPARTMENTS: "closed-Departments",

  //Bank Accounts
  BANK_ACCOUNTS: "bank-accounts",

  //educational unit
  EDUCATIONAL_UNIT: "educational-units",

  //board of studies
  BOARD_OF_STUDIES: "board-of-studies" + "/*",
  BOS: "bos",
  BOS_PROGRAM: "BOSProgram" + "/*",

  // approval based module
  APPROVAL_BASED_MODULE: "approval",

  //programs
  PROGRAMS: "programs" + "/*",

  DEPARTMENT_LEVEL: "department-level" + "/*",
  INSTITUTE_LEVEL: "institute-level" + "/*",

  ACTIVE_PROGRAMS: "active-programs",
  DRAFT_PROGRAMS: "draft-programs",
  CLOSED_PROGRAMS: "closed-programs",
  // access rights
  ACCESS_RIGHTS: "access-rights/*",
};

export const EMPLOYEES_ROUTES = {
  //employee record
  EMPLOYEE_RECORDS: "employee-records",

  //employee settings
  EMPLOYEE_SETTINGS: "employee-settings" + "/*",
  FORM_FIELDS: "form-fields",
  MASTER: "master" + "/*",
  GENDER: "gender",
  APPOINTMENT_TYPE: "appointment-type",
  DESIGNATION: "designation",
  SALUTATIONS: "salutation",
  MARITAL_STATUS: "marital_status",
  MOTHER_TONGUES: "mother_tongues",
  RELIGIONS: "religions",
  CASTE_CATEGORIES: "caste_categories",
  CASTES: "castes",
  EMPLOYEE_NUMBER_SERIES: "employee_number_series",

  //employee login
  EMPLOYEE_LOGINS: "employee-logins",
  EMPLOYEE_DETAILS: ":uid/employeeDetails/*",
};

export const VISION_AND_MISSION_ROUTES = {
  UNIVERSITY_INSTITUTE: "univeristy-institute",
  DEPARTMENT: "department",
};

export const ERP_COORDINATOR_ROUTES = {
  OVERALL: "overall",
  ACADEMIC: "academic/*",
  OFFICE: "office",
};

export const ACADEMIC_ROUTES = {
  COORDINATOR_TYPE: "coordinator-type",
};

export const ACADEMICS_ROUTES = {
  COURSE_MASTER: "/academics/course-management/masters",
  COURSE_MANAGEMENT: "course-management" + "/*",
  QUESTION_BANK: "question-bank",
  MASTER: "masters" + "/*",
  COURSE_CATEGORY: "course-category",
  ELECTIVE_SPECIALIZATION: "elective-specialization",
  FINAL_RESULT_TOOL_TYPE: "result-tool-type",
  EVALUATION_TOOLS: "evaluation-tools" + "/*",
  TOOLS: "tools" + "/*",
  TOOLS_ROUTES: "/academics/evaluation-tools/tools",
  PROGRAM_MANAGEMENT: "program-management" + "/*",
  CURRICULUM_SCHEME: "curriculum-scheme" + "/*",
  CURR_SCHEME: "/academics/program-management/curriculum-scheme/*",
  BOS_UNIVERSITY: "bos-university" + "/*",
  NON_BOS: "non-bos" + "/*",
  TIME_TABLES: "timetable" + "/*",
  GENERAL_SESSIONS: "/academics/timetable/general-sessions",
  ACADEMIC_HOLIDAYS: "/academics/timetable/academic-hoildays",
  BATCH_SCHEME: "/academics/program-management/batch-scheme-mapping/*",
  BATCH_SCHEME_MAPPING: "batch-scheme-mapping/*",
  DAYFORMAT_SETTINGS: "/academics/timetable/dayformat-settings/*",
};

export const TIMETABLE_ROUTES = {
  GENERAL_SESSIONS: "general-sessions",
  ACADEMIC_HOLIDAYS: "academic-hoildays",
  TIME_TABLES: "general-sessions",
  DAYFORMAT_SETTINGS: "dayformat-settings/*",
};

export const ACCESS_RIGHTS_ROUTES = {
  USER_TYPES: "user-types/*",
  POSITIONS: "positions",
  EMPLOYEES: "employees",
};

export const USER_TYPES_ROUTES = {
  STUDENTS: "students",
  PARENTS: "parents",
  EMPLOYEES_USER_TYPE: "employee",
};
