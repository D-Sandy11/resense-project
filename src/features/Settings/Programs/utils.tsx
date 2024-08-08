/* eslint-disable @typescript-eslint/no-explicit-any */
import { IAction } from "@/shared/NewCustomActionPopover/newCustomActionPopover";
import ActionPopoverContainer from "./DepartmentLevel/containers/ActionPopoverContainer";
import { DELETE, EDIT, CLOSE_PROGRAM } from "../constants";
import { SETTINGS_ROUTES } from "@/utils/constants/routeConstants";
import { PROGRAM_STATUS } from "./constants";
import ProgramsListContainer from "./DepartmentLevel/containers/ProgramsListContainer";
import { AntdButton, AntdFlex, AntdInput } from "@/core/AntdWrappers";
import { SearchOutlined } from "@/core/AntdIconsWrappers";
import { ColumnType } from "antd/es/table";
const { ACTIVE_PROGRAMS, DRAFT_PROGRAMS, CLOSED_PROGRAMS } = SETTINGS_ROUTES;

//Keeping this in utils because its reusable
export const tabItems = (programList: any, organisationType: string) => [
  {
    key: ACTIVE_PROGRAMS,
    label: `Active Programs (${programList?.length})`,
    children: (
      <ProgramsListContainer type={ACTIVE_PROGRAMS} programList={programList} organisationType={organisationType} />
    ),
  },
  {
    key: DRAFT_PROGRAMS,
    label: `Draft Programs (${programList?.length})`,
    children: (
      <ProgramsListContainer type={DRAFT_PROGRAMS} programList={programList} organisationType={organisationType} />
    ),
  },
  {
    key: CLOSED_PROGRAMS,
    label: `Closed Programs (${programList?.length})`,
    children: (
      <ProgramsListContainer type={CLOSED_PROGRAMS} programList={programList} organisationType={organisationType} />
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

// Utility type for deep indexing
type NestedKeyOf<T> = {
  [K in keyof T & (string | number)]: T[K] extends object ? `${K}` | `${K}.${NestedKeyOf<T[K]>}` : `${K}`;
}[keyof T & (string | number)];

// Utility type to get the nested value type
type NestedValue<T, P extends string> = P extends `${infer Key}.${infer Rest}`
  ? Key extends keyof T
    ? Rest extends NestedKeyOf<T[Key]>
      ? NestedValue<T[Key], Rest>
      : never
    : never
  : P extends keyof T
    ? T[P]
    : never;

// Helper function to get nested value
const getNestedValue = <T, P extends NestedKeyOf<T>>(obj: T, path: P): NestedValue<T, P> | undefined => {
  return path.split(".").reduce((acc, part) => acc && (acc as Record<string, unknown>)[part], obj as unknown) as
    | NestedValue<T, P>
    | undefined;
};

const getColumnSearchProps = (dataIndex: NestedKeyOf<any>): ColumnType<any> => ({
  filterDropdown: ({ setSelectedKeys, selectedKeys, confirm }: any) => (
    <AntdFlex gap={5} vertical className="p-0.5">
      <AntdInput
        autoFocus
        placeholder="Type text here"
        value={selectedKeys[0]}
        onChange={(e) => {
          setSelectedKeys(e.target.value ? [e.target.value] : []);
          confirm({ closeDropdown: false });
        }}
        onPressEnter={() => {
          confirm();
          setSelectedKeys([]);
        }}
      />
      <AntdButton
        type="primary"
        onClick={() => {
          setSelectedKeys([]);
        }}
        size="small"
        style={{ width: 90 }}
      >
        Reset
      </AntdButton>
    </AntdFlex>
  ),
  filterIcon: (filtered: boolean) => <SearchOutlined style={{ color: filtered ? "#1890ff" : undefined }} />,
  onFilter: (value: boolean | React.Key, record: any): boolean => {
    const nestedValue = getNestedValue(record, dataIndex);
    return nestedValue ? nestedValue.toString().toLowerCase().includes(value.toString().toLowerCase()) : false;
  },
});

//Program list columns
export const departmentLevelProgramColumns = (type: string, organisationType: string) => [
  {
    title: "Program Name",
    dataIndex: ["attributes", "name"],
    ...getColumnSearchProps("attributes.org_type"),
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
