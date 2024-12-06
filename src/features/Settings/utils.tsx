import { SETTINGS_ROUTES } from "@/utils/constants/routeConstants";

import { NO, UNIVERSITY, YES } from "@/features/Settings/constants";

import translator from "@/i18n/translator";

import { IsubFacultyData } from "@/features/Settings/settings";

//const { UNDER_DEVELOPMENT_PAGE } = ROUTES;

const {
  UNI_INSTITUTE_DETAILS,
  ACADEMIC_YEARS_DETAILS,
  ADMINS,
  TERM_DURATION,
  ACADEMIC_MASTERS_DETAILS,
  EDUCATIONAL_UNIT,
  BANK_ACCOUNTS,
  DEPARTMENTS,
  ERP_COORDINATOR,
  BOARD_OF_STUDIES,
  APPROVAL_BASED_MODULE,
  PROGRAMS,
  ACCESS_RIGHTS,
  CAMPUSES,
} = SETTINGS_ROUTES;

export const settingsMenuOptions = (orgType?: string) => [
  {
    title:
      orgType == UNIVERSITY
        ? translator("settings.uniInstDetails.universityTitle")
        : translator("settings.uniInstDetails.instituteTitle"),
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
    title: translator("settings.menuOptions.campuses"),
    path: CAMPUSES,
  },
  {
    title: translator("settings.menuOptions.erpCoordinators"),
    path: ERP_COORDINATOR,
  },
  {
    title: translator("settings.menuOptions.departments"),
    path: DEPARTMENTS,
  },
  {
    title: translator("settings.menuOptions.programs"),
    path: PROGRAMS,
  },
  {
    title: translator("settings.menuOptions.accessRights"),
    path: ACCESS_RIGHTS,
  },
  {
    title: translator("settings.menuOptions.bankDetails"),
    path: BANK_ACCOUNTS,
  },
  {
    title: translator("settings.menuOptions.academicMastersDetails"),
    path: ACADEMIC_MASTERS_DETAILS,
  },
  {
    title: translator("settings.menuOptions.approvalBasedModule"),
    path: APPROVAL_BASED_MODULE,
  },
];

export const universitySettingsMenuOptions = (orgType: string) => {
  const menuOptions = settingsMenuOptions(orgType);

  if (orgType === UNIVERSITY) {
    // Find the index of the ERP_COORDINATOR item
    const erpCoordinatorIndex = menuOptions.findIndex((option) => option.path === ERP_COORDINATOR);

    // Insert EDUCATIONAL_UNIT after ERP_COORDINATOR
    menuOptions.splice(
      erpCoordinatorIndex + 1,
      0,
      ...[
        {
          title: translator("settings.menuOptions.campuses"),
          path: CAMPUSES,
        },
        {
          title: translator("settings.menuOptions.educationalUnits"),
          path: EDUCATIONAL_UNIT,
        },
      ],
    );

    const departmentIndex = menuOptions.findIndex((option) => option.path === DEPARTMENTS);

    // Insert BOARD_OF_STUDIES after ERP_COORDINATOR
    menuOptions.splice(departmentIndex + 1, 0, {
      title: translator("settings.menuOptions.boardOfStudies"),
      path: BOARD_OF_STUDIES,
    });
  }

  return menuOptions;
};

export const subFacultyData: IsubFacultyData[] = [
  { srNo: "1", subFacultyOfStudy: "Engieering and Technology" },
  { srNo: "2", subFacultyOfStudy: "Engieering and Technology" },
  { srNo: "3", subFacultyOfStudy: "Engieering and Technology" },
];

//Yes or no select options
export const yesOrNoSelectOptions = [
  { value: YES, label: "Yes" },
  { value: NO, label: "No" },
];
