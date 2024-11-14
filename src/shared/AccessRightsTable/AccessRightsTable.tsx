/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { useEffect, useState } from "react";
import { Table } from "antd";
import { DownOutlined, RightOutlined } from "@ant-design/icons";

import { AntdTypography } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";

import { accessRightsColumns } from "./AccessRightsTypes";
import { AccessRightEnum } from "./FormatAccessRights";

export const VIEW = "view";
export const EDIT = "edit";

export interface IModuleData {
  key: string;
  menu_key: string;
  title: string;
  is_leaf_node: boolean;
  childModules?: IModuleData[];
  can_view: AccessRightEnum;
  can_create: AccessRightEnum;
  can_update: AccessRightEnum;
  can_delete: AccessRightEnum;
  can_verify: AccessRightEnum;
  can_freeze: AccessRightEnum;
  can_unfreeze: AccessRightEnum;
  can_administrative: AccessRightEnum;
  has_more_permission: boolean;
}

interface AccessRightsTableProps {
  getAccessRightsData?: (data: IModuleData[] | undefined) => void;
  mode: typeof VIEW | typeof EDIT;
  accessRigthsData?: IModuleData[];
}

const AccessRightsTable: React.FC<AccessRightsTableProps> = ({
  getAccessRightsData = () => {},
  mode,
  accessRigthsData,
}) => {
  // const [data, setData] = useState<IModuleData[]>(accessRigthsData || initialAccessRightsData);
  const [data, setData] = useState<IModuleData[] | undefined>(accessRigthsData);

  const [expandedKeys, setExpandedKeys] = useState<string[]>([]);

  // Use useEffect to update the state whenever accessRigthsData changes
  useEffect(() => {
    if (accessRigthsData) {
      setData(accessRigthsData); // Update state with new data
    }
  }, [accessRigthsData]); // Dependency on accessRigthsData prop

  const updateAccessRight = (
    items: IModuleData[] | undefined,
    key: string,
    column: keyof IModuleData,
    value: AccessRightEnum,
  ): IModuleData[] | undefined => {
    return items?.map((item) => {
      if (item.menu_key === key) {
        return {
          ...item,
          [column]: value,
        };
      }

      if (item.childModules) {
        return {
          ...item,
          childModules: updateAccessRight(item.childModules, key, column, value),
        };
      }

      return item;
    });
  };

  const handleCheckboxChange = (checked: boolean, key: string, column: keyof IModuleData) => {
    if (mode === VIEW) return; // Prevent changes in VIEW mode

    const newValue = checked ? AccessRightEnum.Allowed : AccessRightEnum.NotAllowed;
    const newData = updateAccessRight(data, key, column, newValue);
    setData(newData);
  };

  const toggleExpand = (key: string) => {
    setExpandedKeys((prevExpandedKeys) =>
      prevExpandedKeys.includes(key) ? prevExpandedKeys.filter((k) => k !== key) : [...prevExpandedKeys, key],
    );
  };

  const renderChildModules: any = (childModules: IModuleData[]) => {
    return childModules?.map((child) => ({
      ...child,
      key: child.menu_key,
      children: child.childModules ? renderChildModules(child.childModules) : undefined,
    }));
  };

  const dataSource = data?.map((item) => ({
    ...item,
    key: item.menu_key,
    children: item.childModules ? renderChildModules(item.childModules) : undefined,
  }));

  // Call getAccessRightsData whenever the data state changes
  useEffect(() => {
    getAccessRightsData(data);
  }, [data, getAccessRightsData]);

  return (
    <>
      <AntdTypography.Text className="pb-1">{translator("accessRights.permissionSettings")}</AntdTypography.Text>
      <Table
        className="rs-org-table rs-org-scroll-table"
        scroll={{ x: true, y: "true" }}
        columns={accessRightsColumns(handleCheckboxChange, expandedKeys, mode)}
        dataSource={dataSource}
        expandable={{
          expandedRowKeys: expandedKeys,
          onExpand: (_expanded, record) => toggleExpand(record.key),
          expandIcon: ({ expanded, onExpand, record }) =>
            record.childModules ? (
              <span onClick={(e) => onExpand(record, e)} style={{ cursor: "pointer", marginRight: 8 }}>
                {expanded ? <DownOutlined /> : <RightOutlined />}
              </span>
            ) : null,
        }}
        pagination={false}
        rowKey="key"
      />
    </>
  );
};

export default AccessRightsTable;
