import * as Yup from "yup";

import ActionPopOverContainer from "@/features/Settings/TermDuration/containers/ActionPopOverContainer";

import { convertToDateStr } from "@/utils/helpers/dateConverterHelper";

import translator from "@/i18n/translator";
import { EDIT } from "@/features/Settings/constants";

import { IActionPopOverItem, ITermDurationEdit } from "@/features/Settings/TermDuration/termDuration";

export const termDurationColumns = () => [
  {
    title: translator("settings.termDuration.academicPattern"),
    dataIndex: "academic_pattern",
    key: "academicPattern",
  },

  {
    title: translator("settings.termDuration.termI"),
    children: [
      {
        title: translator("settings.termDuration.startDate"),
        dataIndex: "term1_start_date",
        key: "term1StartDate",
        render: (item: string) => (item !== undefined ? convertToDateStr(item) : "-"),
      },
      {
        title: translator("settings.termDuration.endDate"),
        dataIndex: "term1_end_date",
        key: "term1EndDate",
        render: (item: string) => (item !== undefined ? convertToDateStr(item) : "-"),
      },
    ],
  },

  {
    title: translator("settings.termDuration.termII"),
    children: [
      {
        title: translator("settings.termDuration.startDate"),
        dataIndex: "term2_start_date",
        key: "term2StartDate",
        render: (item: string) => (item !== undefined ? convertToDateStr(item) : "-"),
      },
      {
        title: translator("settings.termDuration.endDate"),
        dataIndex: "term2_end_date",
        key: "term2EndDate",
        render: (item: string) => (item !== undefined ? convertToDateStr(item) : "-"),
      },
    ],
  },

  {
    title: translator("settings.termDuration.termIII"),
    children: [
      {
        title: translator("settings.termDuration.startDate"),
        dataIndex: "term3_start_date",
        key: "term3StartDate",
        render: (item: string) => (item !== undefined ? convertToDateStr(item) : "-"),
      },
      {
        title: translator("settings.termDuration.endDate"),
        dataIndex: "term3_end_date",
        key: "term3EndDate",
        render: (item: string) => (item !== undefined ? convertToDateStr(item) : "-"),
      },
    ],
  },

  {
    title: translator("settings.termDuration.action"),
    key: "action",
    render: (item: IActionPopOverItem) => <ActionPopOverContainer item={item} />,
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

export const termDurationEditValidationSchema = (term1Uid: string, term2Uid: string, term3Uid: string) =>
  term1Uid !== undefined
    ? Yup.object().shape({
        term1StartDate: Yup.date().required("settings.termDuration.startDateRequired"),
        term1EndDate: Yup.date().required("settings.termDuration.endDateRequired"),
      })
    : term2Uid !== undefined
      ? Yup.object().shape({
          term2StartDate: Yup.date().required("settings.termDuration.startDateRequired"),
          term2EndDate: Yup.date().required("settings.termDuration.endDateRequired"),
        })
      : term3Uid !== undefined
        ? Yup.object().shape({
            term3StartDate: Yup.date().required("settings.termDuration.startDateRequired"),
            term3EndDate: Yup.date().required("settings.termDuration.endDateRequired"),
          })
        : "";

export const programActionList = () => [
  {
    key: EDIT,
    value: "modal.edit",
    modalTitle: translator("settings.termDuration.editTitle"),
  },
];
