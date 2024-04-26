import * as Yup from "yup";

import { EditOutlined } from "@/core/AntdIconsWrappers";
import { IAcademicDetails, IAcademicYear, IsubFacultyData } from "@/features/Settings/settings";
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

export const academicDetails: IAcademicDetails[] = [
  {
    key: "diploma",
    educationLevel: "Diploma",
    startDate: "12/05/2021",
    endDate: "12/05/2022",
  },
  {
    key: "ug",
    educationLevel: "UG",
    startDate: "12/05/2021",
    endDate: "12/05/2022",
  },
  {
    key: "pg",
    educationLevel: "PG",
    startDate: "12/05/2021",
    endDate: "12/05/2021",
  },
];

export const academicYears: IAcademicYear[] = [
  {
    key: "2023-24",
    academicYear: "2023-24",
  },
  {
    key: "2022-23",
    academicYear: "2022-23",
  },
  {
    key: "2021-22",
    academicYear: "2021-22",
  },
  {
    key: "2020-21",
    academicYear: "2020-21",
  },
  {
    key: "2019-20",
    academicYear: "2019-20",
  },
];

export const columns = [
  {
    title: "Education Level",
    dataIndex: "educationLevel",
    key: "educationLevel",
  },
  {
    title: "Academic Year Start Date",
    dataIndex: "startDate",
    key: "startDate",
  },
  {
    title: "Academic Year End Date",
    dataIndex: "endDate",
    key: "endDate",
  },
  {
    title: "Action",
    key: "action",
    render: () => (
      <EditOutlined onClick={() => alert("Edit icon clicked")} style={{ color: "blue", cursor: "pointer" }} />
    ),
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
