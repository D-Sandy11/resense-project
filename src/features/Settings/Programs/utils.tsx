/* eslint-disable @typescript-eslint/no-explicit-any */
import { IAction } from "@/shared/NewCustomActionPopover/newCustomActionPopover";
import ActionPopoverContainer from "./DepartmentLevel/containers/ActionPopoverContainer";
import { DELETE, EDIT, CLOSE_PROGRAM } from "../constants";
import { SETTINGS_ROUTES } from "@/utils/constants/routeConstants";
import { FORM_KEYS, PROGRAM_STATUS } from "./constants";
import ProgramsListContainer from "./DepartmentLevel/containers/ProgramsListContainer";
import getColumnSearchProps from "@/utils/helpers/columnHelper";
import translator from "@/i18n/translator";
import ProgramInfoContainer from "./DepartmentLevel/containers/ProgramInfoContainer";
import ProgramStructureContainer from "./DepartmentLevel/containers/ProgramStructureContainer";
import QualificationModal from "./SharedComponents/QualificationModal";
import BatchWiseInfoModal from "./SharedComponents/BatchWiseInfoModal";

const { ACTIVE_PROGRAMS, DRAFT_PROGRAMS, CLOSED_PROGRAMS } = SETTINGS_ROUTES;

const {
  PROGRAM_NAME,
  PROGRAM_TYPE,
  EDUCATION_LEVEL,
  DEPARTMENT,
  COMMENCEMENT_YEAR,
  BLUNODE_PROGRAM_CODE_VALUE,
  CLOSURE_YEAR,
} = FORM_KEYS;
//Keeping this in utils because its reusable
export const tabItems = (programList: any, organisationType: string) => [
  {
    key: ACTIVE_PROGRAMS,
    label: `Active Programs (${programList?.active?.length})`,
    children: (
      <ProgramsListContainer
        type={ACTIVE_PROGRAMS}
        programList={programList?.active}
        organisationType={organisationType}
      />
    ),
  },
  {
    key: DRAFT_PROGRAMS,
    label: `Draft Programs (${programList?.draft?.length})`,
    children: (
      <ProgramsListContainer
        type={DRAFT_PROGRAMS}
        programList={programList?.draft}
        organisationType={organisationType}
      />
    ),
  },
  {
    key: CLOSED_PROGRAMS,
    label: `Closed Programs (${programList?.inactive?.length})`,
    children: (
      <ProgramsListContainer
        type={CLOSED_PROGRAMS}
        programList={programList?.inactive}
        organisationType={organisationType}
      />
    ),
  },
];

//To fetch selected program type
export const fetchSelectedProgramType = (type: string) => {
  switch (type) {
    case ACTIVE_PROGRAMS:
      return PROGRAM_STATUS.ACTIVE;
    case DRAFT_PROGRAMS:
      return PROGRAM_STATUS.DRAFT;
    case CLOSED_PROGRAMS:
      return PROGRAM_STATUS.CLOSED;
    default:
      return PROGRAM_STATUS.ACTIVE;
  }
};

//Action list configuration
export const programActionList: Array<IAction> = [
  {
    key: EDIT,
    value: "modal.edit",
    modalTitle: "Edit Program",
  },
  {
    key: DELETE,
    value: "modal.delete",
    modalTitle: "Delete Program",
  },
  {
    key: CLOSE_PROGRAM,
    value: "modal.closeProgram",
    modalTitle: "Close Program",
  },
];

//Program list columns
export const departmentLevelProgramColumns = (type: string, organisationType: string) => [
  {
    title: "Program Name",
    dataIndex: ["attributes", "name"],
    ...getColumnSearchProps("attributes.name"),
    key: "name",
  },
  {
    title: "Program Code",
    dataIndex: ["attributes", "blunode_program_code"],
    key: "blunode_program_code",
  },
  {
    title: "Education Level",
    dataIndex: ["attributes", "edu_level"],
    key: "edu_level",
  },
  {
    title: "Education Unit",
    dataIndex: ["attributes", "edu_unit"],
    key: "edu_unit",
    hidden: organisationType !== "University",
  },
  {
    title: "Basic Qualification Title",
    dataIndex: ["attributes", "name"],
    ...getColumnSearchProps("attributes.name"),
    key: "basicQualificationTitle",
  },
  {
    title: "Program Type",
    dataIndex: ["attributes", "program_type"],
    filters: [
      { text: "Major-Minor", value: "major_minor" },
      { text: "Normal(with Advanced Qualification)", value: "normal_with_advanced_qualification" },
      { text: "Normal(without Advanced Qualification)", value: "normal_without_advanced_qualification" },
    ],
    onFilter: (value: string, record: { attributes: any }) => record.attributes.program_type === value,
    key: "program_type",
  },
  {
    title: "Department",
    dataIndex: ["attributes", "department"],
    //TODO: Need to add filters from department list api
    filters: [{ text: "Dept 1", value: "dept_1" }],
    onFilter: (value: string, record: { attributes: any }) => record.attributes.department === value,
    key: "department",
  },
  {
    title: "Program Duration",
    dataIndex: ["attributes", "department"],
    key: "department",
  },
  {
    title: "Current Intake",
    dataIndex: ["attributes", "department"],
    key: "department",
  },
  {
    title: "Commencement Year",
    dataIndex: ["attributes", "commencement_year"],
    key: "commencement_year",
  },
  {
    title: "Closure Year",
    dataIndex: ["attributes", "closure_year"],
    key: "closure_year",
    hidden: type !== CLOSED_PROGRAMS,
  },
  {
    title: "Action",
    key: "action",
    fixed: "right",
    render: (value: { attributes: any }) => <ActionPopoverContainer item={value.attributes} />,
  },
];

export const examPatterColumn = () => [
  {
    title: "Class Name",
    dataIndex: "class_name",
    key: "class",
  },
  {
    title: "Class Duration",
    dataIndex: "class_duration",
    key: "classDuration",
  },
  {
    title: "No. of Academic Patterns",
    dataIndex: "no_of_academic_terms",
    key: "noOfAcademic",
  },
  {
    title: "Final Exam Applicable",
    dataIndex: "final_exam_applicable",
    key: "finalExamPattern",
  },
  {
    title: "Final Exam Conduction",
    dataIndex: "final_exam_conduction",
    key: "finalExamPattern",
  },
];

export const termTypesColumns = () => [
  {
    title: "Term Type(s)",
    dataIndex: "term_item",
    key: "term_item",
  },
];

//Steps

export const steps = (form: any, current: any) => [
  {
    key: "1",
    label: translator("settings.program.stepper.label.ProgramInfo"),
    content: <ProgramInfoContainer form={form} current={current} />,
  },
  {
    key: "2",
    label: translator("settings.program.stepper.label.ProgramStructure"),
    content: <ProgramStructureContainer form={form} current={current} />,
  },
  {
    key: "3",
    label: translator("settings.program.stepper.label.QualificationTitle"),
    content: <QualificationModal form={form} current={current} />,
  },
  {
    key: "4",
    label: translator("settings.program.stepper.label.BatchWiseInfo"),
    content: <BatchWiseInfoModal form={form} current={current} />,
  },
];

//Initial values of close program Form
export const updatedInitialValues = (programData: any | undefined) => ({
  [PROGRAM_NAME]: programData?.[PROGRAM_NAME],
  [PROGRAM_TYPE]: programData?.[PROGRAM_TYPE],
  [EDUCATION_LEVEL]: programData?.[EDUCATION_LEVEL],
  [DEPARTMENT]: programData?.[DEPARTMENT],
  [BLUNODE_PROGRAM_CODE_VALUE]: programData?.[BLUNODE_PROGRAM_CODE_VALUE],
  [COMMENCEMENT_YEAR]: programData?.[COMMENCEMENT_YEAR],
  [CLOSURE_YEAR]: programData?.[CLOSURE_YEAR],
});
