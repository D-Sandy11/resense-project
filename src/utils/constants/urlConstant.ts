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

//Employee Masters APIs
export const GENDER_URL = "genders";
export const APPOINTMENT_TYPES_URL = "appointment_types";
export const DESIGNATION_URL = "designations";
export const DESIGNATION_REORDER_URL = "designations/reorder";

//academic year api
export const ACADEMICYEARURL = "org_academic_years/added_unadded_years";
export const ACADEMICYEARPOSTURL = "org_academic_years";
export const ACADEMICYEARGETURL = "org_academic_years/fetch_academic_year";
export const ACADEMICYEARPUTURL = "org_academic_years/:uid";
export const ACADEMICYEARAUTOFILLURL = "org_academic_years/auto_fetch_dates";
