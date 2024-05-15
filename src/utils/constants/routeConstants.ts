export const ROUTES = {
  LANDING_PAGE: "/login",
  NOT_FOUND: "/not-found",
  ACCESS_LIST: "/access-list",
  INVALID_INVITATION: "/invalid-invitation",
  DASHBOARD: "/dashboard",
  SETTINGS: "/settings",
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

  //term duration
  TERM_DURATION: "term-duration",

  //Departments
  DEPARTMENTS: "departments/*",
  ACTIVE_DEPARTMENTS: "active-Departments",
  CLOSED_DEPARTMENTS: "closed-Departments",
};
