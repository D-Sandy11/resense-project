import { IAction } from "@/shared/NewCustomActionPopover/newCustomActionPopover";
import ActionPopoverContainer from "./DepartmentLevel/containers/ActionPopoverContainer";
import { DELETE, EDIT, CLOSE_PROGRAM } from "../constants";

/* eslint-disable @typescript-eslint/no-explicit-any */
export const cbcElectiveSystem = {
  YES: "yes",
  NO: "no",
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
    dataIndex: ["programName"],
    key: "programName",
  },
  {
    title: "Program Code",
    dataIndex: ["programCode"],
    key: "programCode",
  },
  {
    title: "Education Level",
    dataIndex: ["educationLevel"],
    key: "educationLevel",
  },
  {
    title: "Basic Qualification Title",
    dataIndex: ["basicQualificationTitle"],
    key: "basicQualificationTitle",
  },
  {
    title: "Program Type",
    dataIndex: ["programType"],
    key: "programType",
  },
  {
    title: "Action",
    key: "action",
    render: (value: { attributes: any }) => <ActionPopoverContainer item={value.attributes} />,
  },
];
