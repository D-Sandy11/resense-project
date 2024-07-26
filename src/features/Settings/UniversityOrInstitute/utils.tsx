import * as Yup from "yup";

import { IsubFacultyData } from "@/features/Settings/settings";
import { phoneRegExp, pinRegExp } from "@/utils/constants/validateConstant";

import { IModifiedEduLevel } from "@/features/Settings/UniversityOrInstitute/universityOrInstitute";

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

export const startingYearValidationSchemas = Yup.object().shape({
  startingYear: Yup.string().required("settings.uniInstDetails.startingYearRequired"),
});

export const activeFromValidationSchemas = Yup.object().shape({
  activeFrom: Yup.string().required("settings.uniInstDetails.eduLevelOfferRequired"),
});

export enum bluNodeDetailsModifier {
  StartingYear = "startingYear",
  EduLevelOffer = "eduLevelOffer",
}

export const getMatchingObjects = (arr1: string[], arr2: { value: string; label: string }[]) => {
  return arr2.filter((item) => arr1?.includes(item.value))?.map((item) => item.label);
};

export const getMatchingObjectsEduLevel = (
  eduLevels: { attributes: { edu_level: string } }[],
  eduLevelList: { value: string; label: string }[],
): IModifiedEduLevel[] => {
  return eduLevels?.map((level) => {
    const eduLevelValue = level.attributes.edu_level;
    const matchingLabel = eduLevelList.find((item) => item.value === eduLevelValue)?.label;
    return {
      attributes: {
        ...level.attributes,
        label: matchingLabel,
      },
    };
  });
};
