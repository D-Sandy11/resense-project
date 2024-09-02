/* eslint-disable @typescript-eslint/no-explicit-any */
// import { IAction } from "@/shared/NewCustomActionPopover/newCustomActionPopover";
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
import { IDeptProgramColumns, IProgramList } from "./program";
import { ISelectOption } from "../settings";

const { ACTIVE_PROGRAMS, DRAFT_PROGRAMS, CLOSED_PROGRAMS } = SETTINGS_ROUTES;

const {
  PROGRAM_NAME,
  PROGRAM_TYPE,
  EDUCATION_LEVEL,
  DEPARTMENT,
  COMMENCEMENT_YEAR,
  BLUNODE_PROGRAM_CODE,
  CLOSURE_YEAR,
  EDUCATIONAL_UNIT,
  MAP_TO_PARENT_PROGRAM,
  FACULTY_OF_STUDY,
  SUB_FACULTY_OF_STUDY,
  INSTITUTE_PROGRAM_CODE,
  IS_BLUNODE_PROGRAM_CODE,
  FY_ACADEMICS_APPLICABLE,
  BRANCH_TRANSFER_APPLICABLE,
  LABEL_STUDENYT_ENROLL_NO,
  CBCS_OR_ELECTIVE_COURSE,
  YEAR_OF_IMPLEMENTATION,
  DOCUMENT,
  PROGRAM_STRUCTURE,
  TERM_DISPLAY_PREFERENCE,
} = FORM_KEYS;

export const initialValues: any = {
  [PROGRAM_NAME]: "",
  [PROGRAM_TYPE]: "",
  [EDUCATION_LEVEL]: "",
  [DEPARTMENT]: "",
  [BLUNODE_PROGRAM_CODE]: "",
  [COMMENCEMENT_YEAR]: "",
  [CLOSURE_YEAR]: "",
  [EDUCATIONAL_UNIT]: "",
  [MAP_TO_PARENT_PROGRAM]: "",
  [FACULTY_OF_STUDY]: "",
  [SUB_FACULTY_OF_STUDY]: "",
  [INSTITUTE_PROGRAM_CODE]: "",
  [IS_BLUNODE_PROGRAM_CODE]: "",
  [FY_ACADEMICS_APPLICABLE]: "",
  [BRANCH_TRANSFER_APPLICABLE]: "",
  [LABEL_STUDENYT_ENROLL_NO]: "",
  [CBCS_OR_ELECTIVE_COURSE]: "",
  [YEAR_OF_IMPLEMENTATION]: "",
  [DOCUMENT]: "",
  [PROGRAM_STRUCTURE]: "",
  [TERM_DISPLAY_PREFERENCE]: "",
  // [HONORS]: [],
  // [DOUBLE_MINOR]: [],
  // [1]: [],
  // [2]: [],
  // [3]: [],
  // [4]: [],
  // [5]: [],
  // [6]: [],
  // [PROGRAM_AFFILIATION]: [],
  // [PROGRAM_INTAKE]: [],
};

//Keeping this in utils because its reusable
export const tabItems = (programList: IProgramList, organisationType: string, departmentsList: ISelectOption) => [
  {
    key: ACTIVE_PROGRAMS,
    label: `Active Programs (${programList?.active?.length})`,
    children: (
      <ProgramsListContainer
        type={ACTIVE_PROGRAMS}
        programList={programList?.active}
        organisationType={organisationType}
        departmentsList={departmentsList}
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
        departmentsList={departmentsList}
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
        departmentsList={departmentsList}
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
export const programActionList = (status: string) => [
  {
    key: EDIT,
    value: "modal.edit",
    modalTitle: "settings.program.modalTitle.edit",
  },
  {
    key: DELETE,
    value: "modal.delete",
    modalTitle: "settings.program.modalTitle.delete",
  },
  {
    key: CLOSE_PROGRAM,
    value: "modal.closeProgram",
    modalTitle: status === PROGRAM_STATUS.CLOSED ? "Edit Closed Program" : "settings.program.modalTitle.delete",
  },
];

//modify label value options to label text
const modifyArray = (arr: ISelectOption[]) => {
  return arr?.map((item: ISelectOption) => ({
    ...item,
    text: item.label,
    label: undefined, // Remove the 'label' property
  }));
};

//Program list columns
export const departmentLevelProgramColumns = (
  type: string,
  organisationType: string,
  departmentsList: ISelectOption[],
): IDeptProgramColumns[] => [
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
    dataIndex: ["attributes", "edu_unit_uid_name"],
    key: "edu_unit_uid_name",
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
    dataIndex: ["attributes", "dept_uid_name"],
    //TODO: Need to add filters from department list api
    filters: modifyArray(departmentsList),
    onFilter: (value: string, record: { attributes: any }) => record.attributes.department === value,
    key: "dept_uid_name",
  },
  {
    title: "Program Duration",
    dataIndex: ["attributes", "program_duration"],
    key: "program_duration",
  },
  {
    title: "Current Intake",
    dataIndex: ["attributes", "current_intake"],
    key: "current_intake",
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
    title: translator("settings.academicMasters.programStructure.termType"),
    dataIndex: "term_item",
    key: "term_item",
  },
];

//Steps

export const steps = (form: any, current: any, initialValues: any, isDraft: boolean, status: string) => [
  {
    key: "1",
    label: translator("settings.program.stepper.label.ProgramInfo"),
    content: (
      <ProgramInfoContainer
        form={form}
        current={current}
        initialValues={initialValues}
        isDraft={isDraft}
        status={status}
      />
    ),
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

//Initial values of program Form
export const updatedInitialValues = (programData: any | undefined) => ({
  //step 1
  [PROGRAM_NAME]: programData?.[PROGRAM_NAME],
  [PROGRAM_TYPE]: programData?.[PROGRAM_TYPE],
  [EDUCATION_LEVEL]: programData?.[EDUCATION_LEVEL],
  [DEPARTMENT]: programData?.[DEPARTMENT],
  [BLUNODE_PROGRAM_CODE]: programData?.[BLUNODE_PROGRAM_CODE],
  [COMMENCEMENT_YEAR]: programData?.[COMMENCEMENT_YEAR],
  [CLOSURE_YEAR]: programData?.[CLOSURE_YEAR],
  [EDUCATIONAL_UNIT]: programData?.[EDUCATIONAL_UNIT],
  [MAP_TO_PARENT_PROGRAM]: programData?.[MAP_TO_PARENT_PROGRAM],
  [FACULTY_OF_STUDY]: programData?.[FACULTY_OF_STUDY],
  [SUB_FACULTY_OF_STUDY]: programData?.[SUB_FACULTY_OF_STUDY],
  [INSTITUTE_PROGRAM_CODE]: programData?.[INSTITUTE_PROGRAM_CODE],
  [IS_BLUNODE_PROGRAM_CODE]: programData?.[IS_BLUNODE_PROGRAM_CODE],
  [FY_ACADEMICS_APPLICABLE]: programData?.[FY_ACADEMICS_APPLICABLE],
  [BRANCH_TRANSFER_APPLICABLE]: programData?.[BRANCH_TRANSFER_APPLICABLE],
  [LABEL_STUDENYT_ENROLL_NO]: programData?.[LABEL_STUDENYT_ENROLL_NO],
  [CBCS_OR_ELECTIVE_COURSE]: programData?.[CBCS_OR_ELECTIVE_COURSE],
  [YEAR_OF_IMPLEMENTATION]: programData?.[YEAR_OF_IMPLEMENTATION],
  [DOCUMENT]: programData?.[DOCUMENT],

  //close program
  [CLOSURE_YEAR]: programData?.[CLOSURE_YEAR],

  //step 2
  [PROGRAM_STRUCTURE]: programData?.[PROGRAM_STRUCTURE],
  [TERM_DISPLAY_PREFERENCE]: programData?.[TERM_DISPLAY_PREFERENCE],
});
