import * as Yup from "yup";

import { EditOutlined } from "@ant-design/icons";
import { IAcademicYear } from "@/features/Settings/settings";
import { ITermDurationEdit, ItermDuration } from "../TermDuration/termDuration";
import translator from "@/i18n/translator";
import { EDIT } from "../constants";
import ActionPopOverContainer from "./containers/ActionPopOverContainer";
import { convertToDateStr } from "@/utils/helpers/dateConverterHelper";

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
    title: "Academic Pattern",
    dataIndex: "academic_pattern",
    key: "academicPattern",
  },

  {
    title: "Term I",
    children: [
      {
        title: "Start Date",
        dataIndex: "term1_start_date",
        key: "term1StartDate",
        render: (item: string) => (item !== undefined ? convertToDateStr(item) : "-"),
      },
      {
        title: "End Date",
        dataIndex: "term1_end_date",
        key: "term1EndDate",
        render: (item: string) => (item !== undefined ? convertToDateStr(item) : "-"),
      },
    ],
  },

  {
    title: "Term II",
    children: [
      {
        title: "Start Date",
        dataIndex: "term2_start_date",
        key: "term2StartDate",
        render: (item: string) => (item !== undefined ? convertToDateStr(item) : "-"),
      },
      {
        title: "End Date",
        dataIndex: "term2_end_date",
        key: "term2EndDate",
        render: (item: string) => (item !== undefined ? convertToDateStr(item) : "-"),
      },
    ],
  },

  {
    title: "Term III",
    children: [
      {
        title: "Start Date",
        dataIndex: "term3_start_date",
        key: "term3StartDate",
        render: (item: string) => (item !== undefined ? convertToDateStr(item) : "-"),
      },
      {
        title: "End Date",
        dataIndex: "term3_end_date",
        key: "term3EndDate",
        render: (item: string) => (item !== undefined ? convertToDateStr(item) : "-"),
      },
    ],
  },

  {
    title: "Action",
    key: "action",
    render: (item: any) => <ActionPopOverContainer item={item} />,
    // render: (record: TermDurationData) => (
    //   <EditOutlined onClick={() => handleEdit(record)} style={{ color: "blue", cursor: "pointer" }} />
    // ),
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
  term1Uid: "",
  term2Uid: "",
  term3Uid: "",
};

export const termDurationEditValidationSchema = Yup.object().shape({
  term1StartDate: Yup.date().required("settings.termDuration.startDateRequired"),
  term1EndDate: Yup.date().required("settings.termDuration.endDateRequired"),
  term2StartDate: Yup.date().required("settings.termDuration.startDateRequired"),
  term2EndDate: Yup.date().required("settings.termDuration.endDateRequired"),
  term3StartDate: Yup.date().required("settings.termDuration.startDateRequired"),
  term3EndDate: Yup.date().required("settings.termDuration.endDateRequired"),
});

export const programActionList = () => [
  {
    key: EDIT,
    value: "modal.edit",
    modalTitle: translator("settings.termDuration.editTitle"),
  },
];
