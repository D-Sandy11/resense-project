import { AlignType } from "rc-table/lib/interface";
import { AntdCheckbox } from "@/core/AntdWrappers";
import { IModuleData, VIEW, EDIT } from "./AccessRightsTable";

// Enum definition for Access Rights
export enum AccessRightEnum {
  Allowed = "allowed",
  NotAllowed = "not_allowed",
  Restricted = "restricted",
}

// Function to generate columns for the table
export const accessRightsColumns = (
  handleCheckboxChange: (checked: boolean, key: string, column: keyof IModuleData) => void,
  _expandedKeys: string[],
  mode: typeof VIEW | typeof EDIT,
) => [
  {
    title: "Modules",
    dataIndex: "menu_name",
    key: "menu_name",
  },
  {
    title: "View",
    dataIndex: "can_view",
    key: "can_view",
    render: (value: AccessRightEnum, record: IModuleData) => (
      <AntdCheckbox
        checked={value === AccessRightEnum.Allowed}
        indeterminate={value === AccessRightEnum.Restricted}
        onChange={
          mode === EDIT && value !== AccessRightEnum.Restricted
            ? (e) => handleCheckboxChange(e.target.checked, record.key, "can_view")
            : undefined
        }
        style={{
          cursor: "not-allowed",
        }}
      />
    ),
    width: "25%",
    align: "center" as AlignType,
  },
  {
    title: "Create",
    dataIndex: "can_create",
    key: "can_create",
    render: (value: AccessRightEnum, record: IModuleData) => (
      <AntdCheckbox
        checked={value === AccessRightEnum.Allowed}
        indeterminate={value === AccessRightEnum.Restricted}
        onChange={
          mode === EDIT && value !== AccessRightEnum.Restricted
            ? (e) => handleCheckboxChange(e.target.checked, record.key, "can_create")
            : undefined
        }
        style={{
          cursor: "not-allowed",
        }}
      />
    ),
    align: "center" as AlignType,
  },
  {
    title: "Update",
    dataIndex: "can_update",
    key: "can_update",
    render: (value: AccessRightEnum, record: IModuleData) => (
      <AntdCheckbox
        checked={value === AccessRightEnum.Allowed}
        indeterminate={value === AccessRightEnum.Restricted}
        onChange={
          mode === EDIT && value !== AccessRightEnum.Restricted
            ? (e) => handleCheckboxChange(e.target.checked, record.key, "can_update")
            : undefined
        }
        style={{
          cursor: "not-allowed",
        }}
      />
    ),
    align: "center" as AlignType,
  },
  {
    title: "Delete",
    dataIndex: "can_delete",
    key: "can_delete",
    render: (value: AccessRightEnum, record: IModuleData) => (
      <AntdCheckbox
        checked={value === AccessRightEnum.Allowed}
        indeterminate={value === AccessRightEnum.Restricted}
        onChange={
          mode === EDIT && value !== AccessRightEnum.Restricted
            ? (e) => handleCheckboxChange(e.target.checked, record.key, "can_delete")
            : undefined
        }
        style={{
          cursor: "not-allowed",
        }}
      />
    ),
    align: "center" as AlignType,
  },
  {
    title: "Verify",
    dataIndex: "can_verify",
    key: "can_verify",
    render: (value: AccessRightEnum, record: IModuleData) => (
      <AntdCheckbox
        checked={value === AccessRightEnum.Allowed}
        indeterminate={value === AccessRightEnum.Restricted}
        onChange={
          mode === EDIT && value !== AccessRightEnum.Restricted
            ? (e) => handleCheckboxChange(e.target.checked, record.key, "can_verify")
            : undefined
        }
        style={{
          cursor: "not-allowed",
        }}
      />
    ),
    align: "center" as AlignType,
  },
  {
    title: "Freeze",
    dataIndex: "can_freeze",
    key: "can_freeze",
    render: (value: AccessRightEnum, record: IModuleData) => (
      <AntdCheckbox
        checked={value === AccessRightEnum.Allowed}
        indeterminate={value === AccessRightEnum.Restricted}
        onChange={
          mode === EDIT && value !== AccessRightEnum.Restricted
            ? (e) => handleCheckboxChange(e.target.checked, record.key, "can_freeze")
            : undefined
        }
        style={{
          cursor: "not-allowed",
        }}
      />
    ),
    align: "center" as AlignType,
  },
  {
    title: "Unfreeze",
    dataIndex: "can_unfreeze",
    key: "can_unfreeze",
    render: (value: AccessRightEnum, record: IModuleData) => (
      <AntdCheckbox
        checked={value === AccessRightEnum.Allowed}
        indeterminate={value === AccessRightEnum.Restricted}
        onChange={
          mode === EDIT && value !== AccessRightEnum.Restricted
            ? (e) => handleCheckboxChange(e.target.checked, record.key, "can_unfreeze")
            : undefined
        }
        style={{
          cursor: "not-allowed",
        }}
      />
    ),
    align: "center" as AlignType,
  },
  {
    title: "Administrative Access",
    dataIndex: "can_administrative",
    key: "can_administrative",
    render: (value: AccessRightEnum, record: IModuleData) => (
      <AntdCheckbox
        checked={value === AccessRightEnum.Allowed}
        indeterminate={value === AccessRightEnum.Restricted}
        onChange={
          mode === EDIT && value !== AccessRightEnum.Restricted
            ? (e) => handleCheckboxChange(e.target.checked, record.key, "can_administrative")
            : undefined
        }
        style={{
          cursor: "not-allowed",
        }}
      />
    ),
    align: "center" as AlignType,
  },
];

// // This file contains diiferent types of accesses which we can assign

// import { AlignType } from "rc-table/lib/interface";

// import { AntdCheckbox } from "@/core/AntdWrappers";

// import { IModuleData } from "./AccessRightsTable";

// // TODO: ignore translations for now. will be added once work on access rights feature is finalized
// export const accessRightsColumns = (
//   handleCheckboxChange: (checked: boolean, key: string, column: keyof IModuleData) => void,
//   expandedKeys: string[],
// ) => [
//   {
//     title: "Modules",
//     dataIndex: "title",
//     key: "title",
//   },
//   {
//     title: "Read",
//     dataIndex: "read",
//     key: "read",
//     render: (_: boolean, record: IModuleData) => (
//       <AntdCheckbox
//         checked={record.read}
//         onChange={(e) => handleCheckboxChange(e.target.checked, record.key, "read")}
//         disabled={expandedKeys.includes(record.key) && record.isParent}
//       />
//     ),
//     align: "center" as AlignType,
//   },
//   {
//     title: "Create",
//     dataIndex: "create",
//     key: "create",
//     render: (_: boolean, record: IModuleData) => (
//       <AntdCheckbox
//         checked={record.create}
//         onChange={(e) => handleCheckboxChange(e.target.checked, record.key, "create")}
//         disabled={expandedKeys.includes(record.key) && record.isParent}
//       />
//     ),
//     align: "center" as AlignType,
//   },
//   {
//     title: "Edit",
//     dataIndex: "edit",
//     key: "edit",
//     render: (_: boolean, record: IModuleData) => (
//       <AntdCheckbox
//         checked={record.edit}
//         onChange={(e) => handleCheckboxChange(e.target.checked, record.key, "edit")}
//         disabled={expandedKeys.includes(record.key) && record.isParent}
//       />
//     ),
//     align: "center" as AlignType,
//   },
//   {
//     title: "Delete",
//     dataIndex: "delete",
//     key: "delete",
//     render: (_: boolean, record: IModuleData) => (
//       <AntdCheckbox
//         checked={record.delete}
//         onChange={(e) => handleCheckboxChange(e.target.checked, record.key, "delete")}
//         disabled={expandedKeys.includes(record.key) && record.isParent}
//       />
//     ),
//     align: "center" as AlignType,
//   },
//   {
//     title: "Verify",
//     dataIndex: "verify",
//     key: "verify",
//     render: (_: boolean, record: IModuleData) => (
//       <AntdCheckbox
//         checked={record.verify}
//         onChange={(e) => handleCheckboxChange(e.target.checked, record.key, "verify")}
//         disabled={expandedKeys.includes(record.key) && record.isParent}
//       />
//     ),
//     align: "center" as AlignType,
//   },
//   {
//     title: "Freeze",
//     dataIndex: "freeze",
//     key: "freeze",
//     render: (_: boolean, record: IModuleData) => (
//       <AntdCheckbox
//         checked={record.freeze}
//         onChange={(e) => handleCheckboxChange(e.target.checked, record.key, "freeze")}
//         disabled={expandedKeys.includes(record.key) && record.isParent}
//       />
//     ),
//     align: "center" as AlignType,
//   },
//   {
//     title: "Unfreeze",
//     dataIndex: "unfreeze",
//     key: "unfreeze",
//     render: (_: boolean, record: IModuleData) => (
//       <AntdCheckbox
//         checked={record.unfreeze}
//         onChange={(e) => handleCheckboxChange(e.target.checked, record.key, "unfreeze")}
//         disabled={expandedKeys.includes(record.key) && record.isParent}
//       />
//     ),
//     align: "center" as AlignType,
//   },
//   {
//     title: "Administrative Access",
//     dataIndex: "administrativeAccess",
//     key: "administrativeAccess",
//     render: (_: boolean, record: IModuleData) => (
//       <AntdCheckbox
//         checked={record.administrativeAccess}
//         onChange={(e) => handleCheckboxChange(e.target.checked, record.key, "administrativeAccess")}
//         disabled={expandedKeys.includes(record.key) && record.isParent}
//       />
//     ),
//     align: "center" as AlignType,
//   },
// ];
