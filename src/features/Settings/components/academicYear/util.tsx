import { EditOutlined } from "@/core/AntdIconsWrappers";

import { IAcademicDetails, IAcademicYear } from "@/features/Settings/components/academicYear/academicYear";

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
