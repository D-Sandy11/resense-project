import { AlignType } from "rc-table/lib/interface";

import { AntdCheckbox } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";

import { IModuleData, VIEW, EDIT } from "./AccessRightsTable";

import MorePermissionsComponent from "./MorePermissions";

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
    title: translator("accessTightsTable.modules"),
    dataIndex: "menu_name",
    key: "menu_name",
    width: "25%",
  },
  {
    title: translator("accessTightsTable.read"),
    dataIndex: "can_view",
    key: "can_view",
    render: (value: AccessRightEnum, record: IModuleData) =>
      !record?.is_leaf_node && (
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
    align: "center" as AlignType,
  },
  {
    title: translator("accessTightsTable.create"),
    dataIndex: "can_create",
    key: "can_create",
    render: (value: AccessRightEnum, record: IModuleData) =>
      !record?.is_leaf_node && (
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
    title: translator("accessTightsTable.edit"),
    dataIndex: "can_update",
    key: "can_update",
    render: (value: AccessRightEnum, record: IModuleData) =>
      !record?.is_leaf_node && (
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
    title: translator("accessTightsTable.delete"),
    dataIndex: "can_delete",
    key: "can_delete",
    render: (value: AccessRightEnum, record: IModuleData) =>
      !record?.is_leaf_node && (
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
    title: translator("accessTightsTable.verify"),
    dataIndex: "can_verify",
    key: "can_verify",
    render: (value: AccessRightEnum, record: IModuleData) =>
      !record?.is_leaf_node && (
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
    title: translator("accessTightsTable.freeze"),
    dataIndex: "can_freeze",
    key: "can_freeze",
    render: (value: AccessRightEnum, record: IModuleData) =>
      !record?.is_leaf_node && (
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
    title: translator("accessTightsTable.unfreeze"),
    dataIndex: "can_unfreeze",
    key: "can_unfreeze",
    render: (value: AccessRightEnum, record: IModuleData) =>
      !record?.is_leaf_node && (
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
    title: translator("accessTightsTable.administrativeAccess"),
    dataIndex: "can_administrative",
    key: "can_administrative",
    render: (value: AccessRightEnum, record: IModuleData) =>
      !record?.is_leaf_node && (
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
  {
    title: "",
    dataIndex: "has_more_permission",
    key: "has_more_permission",
    render: (_: string, record: IModuleData) => {
      return (
        !record?.is_leaf_node && <MorePermissionsComponent morePermissionsDisabled={!record.has_more_permission} />
      );
    },
    align: "center" as AlignType,
  },
];
