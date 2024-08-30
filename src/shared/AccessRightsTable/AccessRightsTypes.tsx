import { AlignType } from "rc-table/lib/interface";
import { AntdCheckbox } from "@/core/AntdWrappers";
import { IModuleData } from "./AccessRightsTable";

// Enum for Access Rights
enum AccessRight {
  Allowed = "allowed",
  NotAllowed = "not_allowed",
  Restricted = "restricted",
}

// TODO: ignore translations for now. will be added once work on access rights feature is finalized
export const accessRightsColumns = (
  handleCheckboxChange: (checked: boolean, key: string, column: keyof IModuleData) => void,
  expandedKeys: string[],
) => [
  {
    title: "Modules",
    dataIndex: "title",
    key: "title",
  },
  {
    title: "Read",
    dataIndex: "read",
    key: "read",
    render: (_: AccessRight, record: IModuleData) => (
      <AntdCheckbox
        checked={record.read === AccessRight.Allowed}
        indeterminate={record.read === AccessRight.Restricted}
        onChange={(e) => handleCheckboxChange(e.target.checked, record.key, "read")}
        disabled={expandedKeys.includes(record.key) && record.isParent}
      />
    ),
    align: "center" as AlignType,
  },
  {
    title: "Create",
    dataIndex: "create",
    key: "create",
    render: (_: AccessRight, record: IModuleData) => (
      <AntdCheckbox
        checked={record.create === AccessRight.Allowed}
        indeterminate={record.create === AccessRight.Restricted}
        onChange={(e) => handleCheckboxChange(e.target.checked, record.key, "create")}
        disabled={expandedKeys.includes(record.key) && record.isParent}
      />
    ),
    align: "center" as AlignType,
  },
  {
    title: "Edit",
    dataIndex: "edit",
    key: "edit",
    render: (_: AccessRight, record: IModuleData) => (
      <AntdCheckbox
        checked={record.edit === AccessRight.Allowed}
        indeterminate={record.edit === AccessRight.Restricted}
        onChange={(e) => handleCheckboxChange(e.target.checked, record.key, "edit")}
        disabled={expandedKeys.includes(record.key) && record.isParent}
      />
    ),
    align: "center" as AlignType,
  },
  {
    title: "Delete",
    dataIndex: "delete",
    key: "delete",
    render: (_: AccessRight, record: IModuleData) => (
      <AntdCheckbox
        checked={record.delete === AccessRight.Allowed}
        indeterminate={record.delete === AccessRight.Restricted}
        onChange={(e) => handleCheckboxChange(e.target.checked, record.key, "delete")}
        disabled={expandedKeys.includes(record.key) && record.isParent}
      />
    ),
    align: "center" as AlignType,
  },
  {
    title: "Verify",
    dataIndex: "verify",
    key: "verify",
    render: (_: AccessRight, record: IModuleData) => (
      <AntdCheckbox
        checked={record.verify === AccessRight.Allowed}
        indeterminate={record.verify === AccessRight.Restricted}
        onChange={(e) => handleCheckboxChange(e.target.checked, record.key, "verify")}
        disabled={expandedKeys.includes(record.key) && record.isParent}
      />
    ),
    align: "center" as AlignType,
  },
  {
    title: "Freeze",
    dataIndex: "freeze",
    key: "freeze",
    render: (_: AccessRight, record: IModuleData) => (
      <AntdCheckbox
        checked={record.freeze === AccessRight.Allowed}
        indeterminate={record.freeze === AccessRight.Restricted}
        onChange={(e) => handleCheckboxChange(e.target.checked, record.key, "freeze")}
        disabled={expandedKeys.includes(record.key) && record.isParent}
      />
    ),
    align: "center" as AlignType,
  },
  {
    title: "Unfreeze",
    dataIndex: "unfreeze",
    key: "unfreeze",
    render: (_: AccessRight, record: IModuleData) => (
      <AntdCheckbox
        checked={record.unfreeze === AccessRight.Allowed}
        indeterminate={record.unfreeze === AccessRight.Restricted}
        onChange={(e) => handleCheckboxChange(e.target.checked, record.key, "unfreeze")}
        disabled={expandedKeys.includes(record.key) && record.isParent}
      />
    ),
    align: "center" as AlignType,
  },
  {
    title: "Administrative Access",
    dataIndex: "administrativeAccess",
    key: "administrativeAccess",
    render: (_: AccessRight, record: IModuleData) => (
      <AntdCheckbox
        checked={record.administrativeAccess === AccessRight.Allowed}
        indeterminate={record.administrativeAccess === AccessRight.Restricted}
        onChange={(e) => handleCheckboxChange(e.target.checked, record.key, "administrativeAccess")}
        disabled={expandedKeys.includes(record.key) && record.isParent}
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
