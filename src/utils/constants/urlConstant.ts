export const AUTHENTICATE_USER = "authentication/authenticate";
export const AUTHENTICATE_USER_WITH_INVITATION = "authentication/validate_and_update_user";
export const GENERATE_TOKEN = "authentication/generate_token";
export const ACCESS_LIST = "authentication/access_list";
export const VALIDATE_INVITATION = "users/details";

export const SYSTEM_CONSTANTS = "system_constant?type=f";
export const SYSTEM_CONSTANT_URL = "system_constant";
export const REGIONS_URL = "regions";

//Admin APIs
export const ADMIN_URL = "admins";

//Academic Masters API
export const FACULTY_OF_STUDY_URL = "faculties";
export const PROGRAM_ADDITIONAL_REQUIREMENT_URL = "program_requirements";
export const PROGRAM_STRUCTURE_URL = "program_structures";
export const VALIDATE_PROGRAM_NAME = "program_structures/validate_name";
export const ACADEMIC_TERMS = "ay_wise_placements";
export const ACADEMIC_TERMS_UPDATE = "ay_wise_placements/update";

// API's for managing file operations of Digital Ocean
export const DOCUMENTS_API_ENDPOINT = "documents";

// ERP Co-ordinator API endpoints
export const ERP_COORDINATOR_API_ENDPOINTS = {
  ERP_COORDINATORS: "erp_coordinators",
  ERP_COORDINATOR_USERS_LIST: "erp_coordinators/employee_details",
  ACADEMIC_COORDINATOR_LIST_DATA: "erp_coordinators/index_academic_coordinator_type?type=f",
  ACADEMIC_COORDINATOR_TYPE: "erp_coordinators/create_academic_coordinator_type",
  GET_ACADEMIC_COORDINATOR_TYPE: "erp_coordinators/index_academic_coordinator_type",
  POSITIONS: "positions",
};

//Educational Unit APIs
export const EDUCATIONAL_UNIT_URL = "educational_units";

export const DEPARTMENTS_ENDPOINTS = {
  FETCH_DEPARTMENTS_URL: "departments",
  FETCH_DEPARTMENT_DETAIL_URL: "departments/:uid",
  FETCH_EDU_FACULTY_COMMENCEMENT_YEAR_URL: "departments/fetch_dropdown_data",
  CREATE_DEPARTMENT: "departments",
  UPDATE_DEPARTMENT: "departments/:uid",
};

//Employee Masters APIs
export const GENDER_URL = "genders";
export const APPOINTMENT_TYPES_URL = "appointment_types";
export const DESIGNATION_URL = "designations";
export const DESIGNATION_REORDER_URL = "designations/reorder";

//academic year api
export const ACADEMICYEARURL = "org_academic_years/added_unadded_years";
export const ACADEMICYEARPOSTURL = "org_academic_years";
export const ACADEMICYEARGETURL = "org_academic_years/fetch_academic_year";
export const ACADEMICYEARPUTURL = "org_academic_years";
export const ACADEMICYEARAUTOFILLURL = "org_academic_years/auto_fetch_dates";

// Vision and Mission APIs
export const VISION_AND_MISSION = "vision_and_missions";
export const EDU_UNIT_URL = "vision_and_missions/listing_edu_unit";
export const LIST_ACADEMIC_YEAR = "vision_and_missions/listing_academic_year";
export const FREEZE_URL = "vision_and_missions/freeze";
export const DOWNLOAD_REPORT = "vision_and_missions/report";
export const DEPARTMENT_LIST = "departments/listing_academic_department";

// Universites/institute APIs
export const UNI_INST_API = {
  ORGINASATION_URL: "organisations",
  ORGANISATION_EDIT_URL: "organisations/:uid",
  ESTABLISHMENT_YEARS_URL: "academic_years",
  EDU_LEVEL_UPDATE_URL: "edu_levels/:uid",
};

//Term duration
export const TERM_DURATION_URL = {
  FETCH_TERM_DETAILS: "term_durations",
  FETCH_ACADEMIC_YEARS: "org_academic_years/added_unadded_years",
  ADD_UPDATE_ACADEMIC_PATTERN: "term_durations",
};

//programs
export const PROGRAMS = "programs";
export const VALIDATE_NAME_OF_PROGRAM = "programs/check_uniqueness";
export const FETCH_DEPARTMENT_OPTIONS = "programs/list_of_departments";
export const FETCH_ALL_DEPARTMENTS = "departments?type=f";

export const FETCH_COMMENCEMENT_YRS = "academic_years";
export const FETCH_FACULTY_SUBFACULTY_OPTIONS = "programs/list_of_faculty_sub_faculty";
export const FETCH_AFFILIATION_TYPE_OPTIONS = "organisations/dropdown_data";

// FormFields APIs
export const FORMFIELDS = "employee_form_fields";

// Employees Record APIs
export const EMPLOYEES_URL = "employees";
export const EMPLOYEES_DROPDOWN_URL = "employees/employees_list";
export const SEND_INVITATION_URL = "employees/send_invitations";
export const DOWNLOAD_BULK_CREATE_TEMPLATE_URL = "employees/bulk_template";
export const DOWNLOAD_BULK_GENERAL_SESSION_URL = "general_sessions/bulk_template/download_template";
export const UPLOAD_BULK_GENERAL_SESSION_URL = "general_sessions/bulk_create/upload";
export const DOWNLOAD_BULK_ACADEMIC_HOLIDAYS_URL = "academic_holidays/bulk_template/download_template";
export const UPLOAD_BULK_ACADEMIC_HOLIDAYS_URL = "academic_holidays/bulk_create/upload";
export const IMPORT_BULK_GENERAL_SESSION_URL = "general_sessions/bulk_create/import";
export const UPLOAD_BULK_CREATE_URL = "employees/bulk_create/upload";
export const IMPORT_BULK_ACADEMIC_HOLIDAY_URL = "academic_holidays/bulk_create/import";
export const IMPORT_BULK_CREATE_URL = "employees/bulk_create/import";

// Employee Technical Skills
export const TECHNICAL_SKILLS_URL = "technical_skills";
export const DOWNLOAD_TECHNICAL_SKILL = "technical_skills/bulk_template/download_report";
export const DOWNLOAD_TECHNICAL_SKILL_TEMPLATE = "technical_skills/bulk_template/report";
export const TECHNICAL_SKILLS_BULK_UPLOAD = "technical_skills/bulk_create/upload";
export const TECHNICAL_SKILLS_BULK_IMPORT = "technical_skills/bulk_create/import";

//OrgSettings APIs
export const ORG_SETTING_URL = "org_settings";

//Course Master
export const COURSE_CATEGORY_URL = "course_categories";
export const ELECTIVE_SPECIALIZATION_URL = "elective_specializations";
export const RESULT_TOOL_TYPE_URL = "final_result_tool_types";
export const DOWNLOAD_CATEGORY_REPORT = "course_categories/report";
export const DOWNLOAD_GENERAL_SESSION_REPORT = "general_sessions/bulk_template/download_report";
export const DOWNLOAD_ACADEMIC_HOLIDAYS_REPORT = "academic_holidays/bulk_template/download_report";
export const DOWNLOAD_ELECTIVE_SPECIALIZATION_REPORT = "elective_specializations/bulk_template";
export const DOWNLOAD_RESULT_TOOL_TYPE_REPORT = "final_result_tool_types/bulk_template";

export const SETTINGS = "/settings";
//Board Of Studies
export const BOARD_OF_STUDY_ENDPOINTS = {
  FETCH_BOARD_OF_STUDY_URL: "board_of_studies",
  FETCH_FACULTY_OF_STUDY_URL: "board_of_studies/fetch_dropdown_data",
};
//approval Based Module
export const APPROVAL_LIST = "approval_based_modules";
export const EMPLOYEE_LIST_DROPDOWN = "erp_coordinators/employee_details";
export const POSITION_LIST_DROPDOWN = "positions?type=f";
//Question Bank
export const QUESTION_BANK_URL = "question_banks";
export const QUESTION_BANK_DROPDOWN_URL = "question_banks/fetch_dropdown_data";

//Difficulty Level
export const DIFFICULTY_LEVEL_URL = "difficulty_levels";

// Tools
export const TOOLS = "tools";

//BOS Program
export const BOS_PROGRAM_API_ENDPOINTS = {
  // PROGRAM_DROPDOWN_GETDATA: "programs/:uid",
  PROGRAM_DROPDOWN: "programs?type=bos_program",
  BOS_DROPDOWN: "board_of_studies?type=f",
  GET_BOS_DATA: "programs",
  GET_BOS_DATA_DROPDOWN: "programs?type=f",
};

export const ACCESS_RIGHTS_API_ENDPOINTS = {
  ACCESS_RIGHTS: "access_rights",
  USER_TYPES: "user_type",
  POSITIONS: "positions",
  REORDER: "reorder",
  POSITION_TYPES: "position_type",
  EMPLOYEES: "employees",
  EMPLOYEES_LIST: "employees_list",
  EMPLOYEES_DEPARTMENTS: "employees_deparments",
  CREATE_MULTIPLE: "create_multiple",
  CREATE_MULTIPLE_BY_EDU_LEVEL: "create_multiple_by_edu_level",
  DEFAULT_ACCESS_RIGHTS: "default_access_rights",
};

// Curriculum Schemes
export const CURRICULUM_SCHEMES = "curriculum_schemes";
export const SCHEME_HONORS = "scheme_honors";
export const MINOR_QUALIFICATION_TITLE = "minor_qual_titles";
export const SCHEME_BOS_MINORS = "scheme_bos_minors";
export const SCHEME_MINORS = "scheme_minors";
export const OFFERED_BY = "scheme_minors/offered_by_list";
export const MINORS_LIST = "scheme_minors/minor_list";

export const EMPLOYEE_MASTERS = {
  EMP_SALUTATIONS: "salutations",
  DOWNLOAD_BULK_SALUTATIONS: "salutations/bulk_template",
  UPLOAD_BULK_SALUTATION: "salutations/bulk_create",

  EMP_MARITAL_STATUS: "marital_statuses",
  DOWNLOAD_BULK_MARITAL_STATUS: "marital_statuses/bulk_template",
  UPLOAD_BULK_MARITAL_STATUS: "marital_statuses/bulk_create",

  EMP_MOTHER_TONGUES: "mother_tongues",
  DOWNLOAD_BULK_MOTHER_TONGUES: "mother_tongues/bulk_template",
  UPLOAD_BULK_MOTHER_TONGUE: "mother_tongues/bulk_create",

  EMP_RELIGIONS: "religions",
  DOWNLOAD_BULK_RELIGIONS: "religions/bulk_template",
  UPLOAD_BULK_RELIGIONS: "religions/bulk_create",

  EMP_CASTE_CATEGORIES: "caste_categories",
  DOWNLOAD_BULK_CASTE_CATEGORIES: "caste_categories/bulk_template",
  UPLOAD_BULK_CASTE_CATEGORIES: "caste_categories/bulk_create",

  EMP_CASTES: "castes",
  DOWNLOAD_BULK_CASTES: "castes/bulk_template",
  UPLOAD_BULK_CASTES: "castes/bulk_create",

  EMP_NUMBER_SERIES: "employee_number_series",

  DOWNLOAD_BULK_GENDERS: "genders/bulk_template",
  UPLOAD_BULK_GENDERS: "genders/bulk_create",
  DOWNLOAD_GENDERS_REPORT: "genders/bulk_template/?type=download_report",

  DOWNLOAD_BULK_DESIGNATIONS: "designations/bulk_template",
  UPLOAD_BULK_DESIGNATIONS: "designations/bulk_create",
  DOWNLOAD_DESIGNATIONS_REPORT: "designations/bulk_template/?type=download_report",

  DOWNLOAD_BULK_APPOINTMENT_TYPES: "appointment_types/bulk_template",
  UPLOAD_BULK_APPOINTMENT_TYPES: "appointment_types/bulk_create",
  DOWNLOAD_APPOINTMENT_TYPES_REPORT: "appointment_types/bulk_template/?type=download_report",

  DOWNLOAD_SALUTATIONS_REPORT: "salutations/bulk_template/?type=download_report",
  DOWNLOAD_MARITAL_STATUS_REPORT: "marital_statuses/bulk_template/?type=download_report",
  DOWNLOAD_MOTHER_TONGUES_REPORT: "mother_tongues/bulk_template/?type=download_report",
  DOWNLOAD_RELIGIONS_REPORT: "religions/bulk_template/?type=download_report",
  DOWNLOAD_CASTES_REPORT: "castes/bulk_template/?type=download_report",
  DOWNLOAD_CASTE_CATEGORIES_REPORT: "caste_categories/bulk_template/?type=download_report",
  FETCH_CASTES_FOR_RELIGIONS: "castes/fetch_religions_caste",
};

export const GENERAL_SESSION_URL = "general_sessions";
export const ACADEMIC_HOLIDAYS_URL = "academic_holidays";
export const ACADEMIC_HOLIDAYS_URL_POST = "academic_holiday";

// Curriculum Schemes
export const SCHEME_HONORS_PROGRAM_LIST = "scheme_honors/program_list";

// Academics ==> Program Management ==> Batch Scheme Mapping
export const BATCH_SCHEME_MAPPING_URL = "scheme_batches";
export const PROGRAM_LIST_BATCH_SCHEME = "scheme_batches/program_list";
export const CURRICULUM_SCHEME_LIST_BATCH_SCHEME = "scheme_batches/curriculum_schemes_list";

export const COURSE_MASTERS = {
  DOWNLOAD_FINAL_RESULT_TOOL_TYPES_REPORT: "final_result_tool_types/bulk_template/?type=download_report",
  DOWNLOAD_BULK_FINAL_RESULT_TOOL_TYPES: "final_result_tool_types/bulk_template",
  UPLOAD_BULK_FINAL_RESULT_TOOL_TYPES: "final_result_tool_types/bulk_create",

  DOWNLOAD_ELECTIVE_SPECIALIZATION_REPORT: "elective_specializations/bulk_template/?type=download_report",
  DOWNLOAD_BULK_ELECTIVE_SPECIALIZATION: "elective_specializations/bulk_template",
  UPLOAD_BULK_ELECTIVE_SPECIALIZATION: "elective_specializations/bulk_create",

  DOWNLOAD_COURSE_CATEGORIES_REPORT: "course_categories/bulk_template/?type=download_report",
  DOWNLOAD_BULK_COURSE_CATEGORIES: "course_categories/bulk_template",
  UPLOAD_BULK_COURSE_CATEGORIES: "course_categories/bulk_create",
};

export const ADDRESSES_URLS = {
  ADDRESS_URL: "addresses",
};
export const DAYFORMAT_SETTINGS_URL = "day_formats";
