import * as Yup from "yup";

import { IsubFacultyData } from "@/features/Settings/settings";
import { phoneRegExp, pinRegExp } from "@/utils/constants/validateConstant";

import { SETTINGS_ROUTES, ROUTES } from "@/utils/constants/routeConstants";

const { NOT_FOUND } = ROUTES;
const { UNI_INSTITUTE_DETAILS, ACADEMIC_YEARS_DETAILS, ADMINS } = SETTINGS_ROUTES;

export const settingsMenuOptions = [
  {
    title: "University/Institute Details",
    path: UNI_INSTITUTE_DETAILS,
  },
  { title: "Academic Years", path: ACADEMIC_YEARS_DETAILS },
  { title: "Term Duration", path: NOT_FOUND },
  { title: "Admins", path: ADMINS },
  { title: "ERP Coordinators", path: NOT_FOUND },
  { title: "Departments", path: NOT_FOUND },
  { title: "Programs", path: NOT_FOUND },
  { title: "Access Rights - User Type", path: NOT_FOUND },
  { title: "Access Rights - Positions", path: NOT_FOUND },
  { title: "Access Rights - Approval Process", path: NOT_FOUND },
  { title: "Academic Master", path: NOT_FOUND },
  { title: "Bank Details", path: NOT_FOUND },
];

export const subFacultyData: IsubFacultyData[] = [
  { srNo: "1", subFacultyOfStudy: "Engieering and Technology" },
  { srNo: "2", subFacultyOfStudy: "Engieering and Technology" },
  { srNo: "3", subFacultyOfStudy: "Engieering and Technology" },
];

export const subFacultyColumns = [
  {
    title: "Sr no",
    dataIndex: "srNo",
    key: "srNo",
  },
  {
    title: "Sub-Faculty of Study",
    dataIndex: "subFacultyOfStudy",
    key: "subFacultyOfStudy",
  },
];

export const basicDetailsInitialValues = {
  uniInstName: "Anantrao Pawar college of Engineering",
  displayName: "University of Pune",
  addressLine1: "Address Line 1",
  addressLine2: "Address Line 2",
  city: "Pune",
  pincode: "411033",
  state: "Maharashtra",
  country: "India",
  emailId: "coe@sveri.ac.in",
  contactNumber: "9545553888",
};

export const validationSchemas = Yup.object().shape({
  uniInstName: Yup.string().required("settings.uniInstDetails.universityNameRequired"),
  displayName: Yup.string().required("settings.uniInstDetails.displayNameRequired"),
  addressLine1: Yup.string().required("settings.uniInstDetails.addressLine1Required"),
  addressLine2: Yup.string().required("settings.uniInstDetails.addressLine2Required"),
  city: Yup.string().required("settings.uniInstDetails.cityRequired"),
  pincode: Yup.string()
    .matches(pinRegExp, "settings.uniInstDetails.pincodeRequired")
    .required("settings.uniInstDetails.pincodeRequired"),
  state: Yup.string().required("settings.uniInstDetails.stateRequired"),
  country: Yup.string().required("settings.uniInstDetails.countryRequired"),
  emailId: Yup.string()
    .email("settings.uniInstDetails.emailValidRequired")
    .required("settings.uniInstDetails.universityEmailRequired"),
  contactNumber: Yup.string()
    .matches(phoneRegExp, "settings.uniInstDetails.contactInvalidRequired")
    .required("settings.uniInstDetails.universityContactRequired"),
});
