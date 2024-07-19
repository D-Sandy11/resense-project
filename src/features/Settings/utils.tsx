import { SETTINGS_ROUTES, ROUTES } from "@/utils/constants/routeConstants";
import { IsubFacultyData } from "./settings";
import translator from "@/i18n/translator";

const { NOT_FOUND } = ROUTES;
const {
  UNI_INSTITUTE_DETAILS,
  ACADEMIC_YEARS_DETAILS,
  ADMINS,
  TERM_DURATION,
  ACADEMIC_MASTERS_DETAILS,
  EDUCATIONAL_UNIT,
  BANK_ACCOUNTS,
  DEPARTMENTS,
} = SETTINGS_ROUTES;

export const settingsMenuOptions = () => [
  {
    title: translator("settings.menuOptions.universityInstituteDetails"),
    path: UNI_INSTITUTE_DETAILS,
  },
  {
    title: translator("settings.menuOptions.academicYears"),
    path: ACADEMIC_YEARS_DETAILS,
  },
  {
    title: translator("settings.menuOptions.termDuration"),
    path: TERM_DURATION,
  },
  {
    title: translator("settings.menuOptions.admins"),
    path: ADMINS,
  },
  {
    title: translator("settings.menuOptions.erpCoordinators"),
    path: NOT_FOUND,
  },
  {
    title: translator("settings.menuOptions.departments"),
    path: DEPARTMENTS,
  },
  {
    title: translator("settings.menuOptions.programs"),
    path: NOT_FOUND,
  },
  {
    title: translator("settings.menuOptions.accessRightsUserType"),
    path: NOT_FOUND,
  },
  {
    title: translator("settings.menuOptions.accessRightsPositions"),
    path: NOT_FOUND,
  },
  {
    title: translator("settings.menuOptions.accessRightsApprovalProcess"),
    path: NOT_FOUND,
  },
  {
    title: translator("settings.menuOptions.academicMastersDetails"),
    path: ACADEMIC_MASTERS_DETAILS,
  },
  {
    title: translator("settings.menuOptions.bankDetails"),
    path: BANK_ACCOUNTS,
  },
];

export const universitySettingsMenuOptions = () => [
  ...settingsMenuOptions(),
  {
    title: translator("settings.menuOptions.educationalUnits"),
    path: EDUCATIONAL_UNIT,
  },
];

export const subFacultyData: IsubFacultyData[] = [
  { srNo: "1", subFacultyOfStudy: "Engieering and Technology" },
  { srNo: "2", subFacultyOfStudy: "Engieering and Technology" },
  { srNo: "3", subFacultyOfStudy: "Engieering and Technology" },
];
