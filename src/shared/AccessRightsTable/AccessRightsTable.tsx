// Access Rights with modules component

import React, { useState } from "react";

import { AntdFlex, AntdTable } from "@/core/AntdWrappers";
import { DownOutlined, RightOutlined } from "@/core/AntdIconsWrappers";

import { accessRightsColumns } from "./AccessRightsTypes";

import { initialAccessRightsData } from "./AccessRightsModules";

export interface IModuleData {
  key: string;
  title: string;
  isParent: boolean;
  childModules?: IModuleData[];
  read: boolean;
  create: boolean;
  edit: boolean;
  delete: boolean;
  verify: boolean;
  freeze: boolean;
  unfreeze: boolean;
  administrativeAccess: boolean;
}

// TODO: remove this prop as optional once this component is used and make it compulsory
interface IAccessRightsTable {
  getAccessRightsData?: (data: IModuleData[]) => void;
  mode: "view" | "edit";
  accessRigthsData: IModuleData[];
}

const AccessRightsTable: React.FC<IAccessRightsTable> = ({
  getAccessRightsData = () => {},
  mode,
  accessRigthsData,
}) => {
  const [data, setData] = useState<IModuleData[]>(initialAccessRightsData);
  // const [data, setData] = useState<IModuleData[]>(accessRigthsData);
  debugger;
  const [expandedKeys, setExpandedKeys] = useState<string[]>([]);

  console.log("access rights mode --------", mode);

  // Note: this returns access rights data object from here
  getAccessRightsData(data);

  const handleCheckboxChange = (checked: boolean, key: string, column: keyof IModuleData) => {
    const newData = data.map((item) => {
      if (item.key === key) {
        return { ...item, [column]: checked };
      }
      if (item.childModules) {
        return {
          ...item,
          childModules: item.childModules.map((childItem) => {
            if (childItem.key === key) {
              return { ...childItem, [column]: checked };
            }
            return childItem;
          }),
        };
      }
      return item;
    });
    setData(newData);
  };

  const toggleExpand = (key: string) => {
    if (expandedKeys.includes(key)) {
      setExpandedKeys(expandedKeys.filter((k) => k !== key));
    } else {
      setExpandedKeys([...expandedKeys, key]);
    }
  };

  const renderChildModules = (childModules: IModuleData[]): IModuleData[] => {
    return childModules.map((child) => ({
      ...child,
      children: child.childModules ? renderChildModules(child.childModules) : undefined,
    }));
  };

  const dataSource = data.map((item) => ({
    ...item,
    children: item.childModules ? renderChildModules(item.childModules) : undefined,
  }));

  // to check access rights data in console
  console.log("Acess rights data = ", data);

  // TODO: use Text instead of span once design is fixed and also update inline style in expandIcon span
  return (
    <AntdFlex className="flex-1 ovf-y">
      <AntdTable
        columns={accessRightsColumns(handleCheckboxChange, expandedKeys)}
        dataSource={dataSource}
        expandable={{
          indentSize: 24,
          expandedRowKeys: expandedKeys,
          onExpand: (expanded, record) => toggleExpand(record.key),
          expandIcon: ({ expanded, onExpand, record }) =>
            record.isParent ? (
              <>
                <span onClick={(e) => onExpand(record, e)} style={{ cursor: "pointer", marginRight: 8 }}>
                  {expanded ? <DownOutlined /> : <RightOutlined />}
                </span>
                <span>{record.title}</span>
              </>
            ) : null,
        }}
        pagination={false}
        rowKey="key"
        className="rs-org-table wp100"
      />
    </AntdFlex>
  );
};

export default AccessRightsTable;
