import * as Yup from "yup";
import { EditOutlined } from "@/core/AntdIconsWrappers";
import { IAcademicDetails, IAcademicYear } from "@/features/Settings/settings";
import { themeConfig } from "@/ThemeConfig";

const academicDetails: IAcademicDetails[] = [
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

type HandleEditClick = (record: IAcademicDetails) => void;

export const columns = (handleEditClick: HandleEditClick) => [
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
    render: (record: IAcademicDetails) => (
      <EditOutlined
        onClick={() => handleEditClick(record)}
        style={{ color: themeConfig.token.secondaryGrey, cursor: "pointer" }}
      />
    ),
  },
];

export const validationSchemas = Yup.object().shape({
  startDate: Yup.date()
    .required("settings.academicYear.startDateRequired")
    .min(new Date(), "settings.academicYear.startDateMessage"),
  endDate: Yup.date()
    .required("settings.academicYear.endDate")
    .min(Yup.ref("startDate"), "settings.academicYear.endDateMessage"),
});

export const AcademicYearInitialValues = {
  // Define your initial form values here
  startDate: "",
  endDate: "",
  applyToAll: false,
};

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

export default academicDetails;
