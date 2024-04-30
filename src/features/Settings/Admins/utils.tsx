import { EditOutlined } from "@/core/AntdIconsWrappers";
import { IAcademicDetails } from "@/features/Settings/settings";

export const adminData: IAcademicDetails[] = [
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

export const adminColumns = [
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
