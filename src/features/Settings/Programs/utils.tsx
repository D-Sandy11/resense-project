import { IAction } from "@/shared/NewCustomActionPopover/newCustomActionPopover";
import ActionPopoverContainer from "./DepartmentLevel/containers/ActionPopoverContainer";
import { DELETE, EDIT, CLOSE_PROGRAM } from "../constants";
import { SETTINGS_ROUTES } from "@/utils/constants/routeConstants";
import { PROGRAM_STATUS } from "./constants";
import ProgramsListContainer from "./DepartmentLevel/containers/ProgramsListContainer";
const { ACTIVE_PROGRAMS, DRAFT_PROGRAMS, CLOSED_PROGRAMS } = SETTINGS_ROUTES;

/* eslint-disable @typescript-eslint/no-explicit-any */
export const cbcElectiveSystem = {
  YES: "yes",
  NO: "no",
};

//Keeping this in utils because its reusable
export const tabItems = [
  {
    key: ACTIVE_PROGRAMS,
    label: "Active Programs",
    children: <ProgramsListContainer type={ACTIVE_PROGRAMS} />,
  },
  {
    key: DRAFT_PROGRAMS,
    label: "Draft Programs",
    children: <ProgramsListContainer type={DRAFT_PROGRAMS} />,
  },
  {
    key: CLOSED_PROGRAMS,
    label: "Closed Programs",
    children: <ProgramsListContainer type={CLOSED_PROGRAMS} />,
  },
];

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

//mock data
export const departmentLevelProgramData = [
  {
    key: "1",
    programName: "Computer Science",
    programCode: "CS101",
    educationLevel: "Undergraduate",
    basicQualificationTitle: "High School Diploma",
    programType: "Full-time",
  },
  {
    key: "2",
    programName: "Business Administration",
    programCode: "BA202",
    educationLevel: "Postgraduate",
    basicQualificationTitle: "Bachelor's Degree",
    programType: "Part-time",
  },
  {
    key: "3",
    programName: "Mechanical Engineering",
    programCode: "ME303",
    educationLevel: "Undergraduate",
    basicQualificationTitle: "High School Diploma",
    programType: "Full-time",
  },
];

//Program list columns
export const departmentLevelProgramColumns = () => [
  {
    title: "Program Name",
    dataIndex: ["attributes", "name"],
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
    title: "Basic Qualification Title",
    dataIndex: ["attributes", "name"],
    key: "basicQualificationTitle",
  },
  {
    title: "Program Type",
    dataIndex: ["attributes", "program_type"],
    key: "program_type",
  },
  {
    title: "Action",
    key: "action",
    fixed: "right",
    render: (value: { attributes: any }) => <ActionPopoverContainer item={value.attributes} />,
  },
];
