import * as Yup from "yup";

import { EditOutlined } from "@ant-design/icons";
import { IAcademicYear } from "@/features/Settings/settings";
import { ITermDurationEdit, ItermDuration } from "../TermDuration/termDuration";
import { themeConfig } from "@/ThemeConfig";

export type TermDurationData = {
  academicPattern: string;
  term1StartDate: string;
  term1EndDate: string;
  term2StartDate: string;
  term2EndDate: string;
  term3StartDate: string;
  term3EndDate: string;
};
type HandleEditFunction = (rowData: TermDurationData) => void;

export const termDurationColumns = (handleEdit: HandleEditFunction) => [
  {
    title: "Scademic Pattern",
    dataIndex: "academicPattern",
    key: "academicPattern",
  },
  {
    title: "Start Date",
    dataIndex: "term1StartDate",
    key: "term1StartDate",
  },
  {
    title: "End Date",
    dataIndex: "term1EndDate",
    key: "term1EndDate",
  },
  {
    title: "Start Date",
    dataIndex: "term2StartDate",
    key: "term2StartDate",
  },
  {
    title: "End Date",
    dataIndex: "term2EndDate",
    key: "term2EndDate",
  },
  {
    title: "Start Date",
    dataIndex: "term3StartDate",
    key: "term3StartDate",
  },
  {
    title: "End Date",
    dataIndex: "term3EndDate",
    key: "term3EndDate",
  },
  {
    title: "Action",
    key: "action",
    render: (record: TermDurationData) => (
      <EditOutlined
        onClick={() => handleEdit(record)}
        style={{ color: themeConfig.token.secondaryGrey, cursor: "pointer" }}
      />
    ),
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

export const termDurationData: ItermDuration[] = [
  {
    key: "annual",
    academicPattern: "Annual",
    term1StartDate: "",
    term1EndDate: "",
    term2StartDate: "string",
    term2EndDate: "string",
    term3StartDate: "string",
    term3EndDate: "string",
  },
  {
    key: "semester",
    academicPattern: "Semester",
    term1StartDate: "",
    term1EndDate: "",
    term2StartDate: "string",
    term2EndDate: "string",
    term3StartDate: "string",
    term3EndDate: "string",
  },
  {
    key: "trimester",
    academicPattern: "Trimester",
    term1StartDate: "",
    term1EndDate: "",
    term2StartDate: "string",
    term2EndDate: "string",
    term3StartDate: "string",
    term3EndDate: "string",
  },
  {
    key: "custom",
    academicPattern: "Custom",
    term1StartDate: "",
    term1EndDate: "",
    term2StartDate: "string",
    term2EndDate: "string",
    term3StartDate: "string",
    term3EndDate: "string",
  },
];

export const termDurationData1: ItermDuration[] = [
  {
    key: "annual",
    academicPattern: "Annual",
    term1StartDate: "12/12/2021",
    term1EndDate: "12/12/2021",
    term2StartDate: "-",
    term2EndDate: "-",
    term3StartDate: "12/12/2021",
    term3EndDate: "12/12/2021",
  },
  {
    key: "semester",
    academicPattern: "Semester",
    term1StartDate: "-",
    term1EndDate: "-",
    term2StartDate: "12/12/2021",
    term2EndDate: "12/12/2021",
    term3StartDate: "12/12/2021",
    term3EndDate: "12/12/2021",
  },
  {
    key: "trimester",
    academicPattern: "Trimester",
    term1StartDate: "-",
    term1EndDate: "-",
    term2StartDate: "-",
    term2EndDate: "-",
    term3StartDate: "-",
    term3EndDate: "-",
  },
  {
    key: "custom",
    academicPattern: "Custom",
    term1StartDate: "",
    term1EndDate: "",
    term2StartDate: "12/12/2021",
    term2EndDate: "12/12/2021",
    term3StartDate: "-",
    term3EndDate: "-",
  },
];

export const termDurationInitialValues: ITermDurationEdit = {
  term1StartDate: "",
  term1EndDate: "",
  term2StartDate: "",
  term2EndDate: "",
  term3StartDate: "",
  term3EndDate: "",
  applyToAll: false,
  academicYear: "2023-24",
  educationLevel: "UG",
  termType: "Regular",
  academicPattern: "Trimester",
};

export const termDurationEditValidationSchema = Yup.object().shape({
  term1StartDate: Yup.date().required("settings.termDuration.startDateRequired"),
  term1EndDate: Yup.date().required("settings.termDuration.endDateRequired"),
  term2StartDate: Yup.date().required("settings.termDuration.startDateRequired"),
  term2EndDate: Yup.date().required("settings.termDuration.endDateRequired"),
  term3StartDate: Yup.date().required("settings.termDuration.startDateRequired"),
  term3EndDate: Yup.date().required("settings.termDuration.endDateRequired"),
});
