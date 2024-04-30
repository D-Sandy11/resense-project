import * as Yup from "yup";

import { IsubFacultyData } from "@/features/Settings/settings";
import { phoneRegExp, pinRegExp } from "@/utils/constants/validateConstant";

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

export const bluNodeDetailsInitialValues = {
  orgId: "ABD1234ODE",
  startingYear: "2012-13",
  eduLevelOffer1: "UG",
  activeFrom: "2012-13",
  eduLevelOffer2: "PG",
  activeFrom2: "2012-13",
  appAffiliationType1: "Tier (Autonomus)",
  appAffiliationType2: "TierI (Autonomus)",
  appAffiliationType3: "TierII (Independent)",
  subFacultyData: subFacultyData,
};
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

export const bluNodeDeailsValidationSchemas = Yup.object().shape({
  //Will add validation while implementing API as we have only one field in this modal
});

export enum bluNodeDetailsModifier {
  StartingYear = "startingYear",
  EduLevelOffer1 = "eduLevelOffer1",
  EduLevelOffer2 = "eduLevelOffer2",
}
export const startingYearOptions = [
  { value: "2012-13", label: "2012-13" },
  { value: "2013-14", label: "2013-14" },
];

export const activeFromOptions = [
  { value: "2012-13", label: "2012-13" },
  { value: "2013-14", label: "2013-14" },
];
