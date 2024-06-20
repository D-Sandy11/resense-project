export const AUTHENTICATE_USER = "authentication/authenticate";
export const AUTHENTICATE_USER_WITH_INVITATION = "authentication/validate_and_update_user";
export const GENERATE_TOKEN = "authentication/generate_token";
export const ACCESS_LIST = "authentication/access_list";
export const VALIDATE_INVITATION = "users/details";

export const SYSTEM_CONSTANTS = "system_constant?type=f";

//Admin APIs
export const ADMIN_URL = "admins";

//Academic Masters API
export const FACULTY_OF_STUDY_URL = "faculties";
export const PROGRAM_ADDITIONAL_REQUIREMENT_URL = "program_requirements";
export const PROGRAM_STRUCTURE_URL = "program_structures";

// API's for managing file operations of Digital Ocean
export const DOCUMENTS_API_ENDPOINTS = {
  UPLOAD_DOCUMENTS: "documents/upload",
  LIST_DOCUMENTS: "documents/list_documents",
  DELETE_DOCUEMT: "/documents",
};

//Educational Unit APIs
export const EDUCATIONAL_UNIT_URL = "educational_units";

export const DEPARTMENTS_ENDPOINTS = {
  FETCH_DEPARTMENTS_URL: "departments",
  FETCH_DEPARTMENT_DETAIL_URL: "departments/:uid",
  FETCH_EDU_FACULTY_COMMENCEMENT_YEAR_URL: "departments/listing_data",
  CREATE_DEPARTMENT: "departments",
  UPDATE_DEPARTMENT: "departments/:uid",
};
