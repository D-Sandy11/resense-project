import { SETTINGS_ROUTES, ROUTES } from "@/utils/constants/routeConstants";
import { IsubFacultyData } from "./settings";

const { NOT_FOUND } = ROUTES;
const { UNI_INSTITUTE_DETAILS, ACADEMIC_YEARS_DETAILS, ADMINS, TERM_DURATION, ACADEMIC_MASTERS_DETAILS, EDUCATIONAL_UNIT } =
  SETTINGS_ROUTES;

export const settingsMenuOptions = [
  {
    title: "University/Institute Details",
    path: UNI_INSTITUTE_DETAILS,
  },
  { title: "Academic Years", path: ACADEMIC_YEARS_DETAILS },
  { title: "Term Duration", path: TERM_DURATION },
  { title: "Admins", path: ADMINS },
  { title: "ERP Coordinators", path: NOT_FOUND },
  { title: "Departments", path: NOT_FOUND },
  { title: "Programs", path: NOT_FOUND },
  { title: "Access Rights - User Type", path: NOT_FOUND },
  { title: "Access Rights - Positions", path: NOT_FOUND },
  { title: "Access Rights - Approval Process", path: NOT_FOUND },
  { title: "Academic Master", path: ACADEMIC_MASTERS_DETAILS },
  { title: "Bank Details", path: NOT_FOUND },
  { title: "Educational Units", path: EDUCATIONAL_UNIT },
];

export const subFacultyData: IsubFacultyData[] = [
  { srNo: "1", subFacultyOfStudy: "Engieering and Technology" },
  { srNo: "2", subFacultyOfStudy: "Engieering and Technology" },
  { srNo: "3", subFacultyOfStudy: "Engieering and Technology" },
];
