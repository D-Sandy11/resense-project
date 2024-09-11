/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { useEffect, useState } from "react";
import { Table } from "antd";
import { DownOutlined, RightOutlined } from "@ant-design/icons";
import { accessRightsColumns } from "./AccessRightsTypes";
// import { initialAccessRightsData } from "./AccessRightsModules";
import { AccessRightEnum } from "./FormatAccessRights";

export const VIEW = "view";
export const EDIT = "edit";

export interface IModuleData {
  key: string;
  menu_key: string;
  title: string;
  isParent: boolean;
  childModules?: IModuleData[];
  can_view: AccessRightEnum;
  can_create: AccessRightEnum;
  can_update: AccessRightEnum;
  can_delete: AccessRightEnum;
  can_verify: AccessRightEnum;
  can_freeze: AccessRightEnum;
  can_unfreeze: AccessRightEnum;
  can_administrative: AccessRightEnum;
}

interface AccessRightsTableProps {
  getAccessRightsData?: (data: IModuleData[]) => void;
  mode: typeof VIEW | typeof EDIT;
  accessRigthsData?: IModuleData[];
}

// const AccessRightsTable: React.FC<AccessRightsTableProps> = ({
//   getAccessRightsData = () => {},
//   mode,
//   accessRigthsData,
// }) => {
//   const [data, setData] = useState<IModuleData[]>(accessRigthsData || initialAccessRightsData);
//   const [expandedKeys, setExpandedKeys] = useState<string[]>([]);

//   const updateAccessRight = (
//     items: IModuleData[],
//     key: string,
//     column: keyof IModuleData,
//     value: AccessRightEnum,
//   ): IModuleData[] => {
//     return items.map((item) => {
//       if (item.menu_key === key) {
//         return {
//           ...item,
//           [column]: value,
//         };
//       }

//       if (item.childModules) {
//         return {
//           ...item,
//           childModules: updateAccessRight(item.childModules, key, column, value),
//         };
//       }

//       return item;
//     });
//   };

//   const handleCheckboxChange = (checked: boolean, key: string, column: keyof IModuleData) => {
//     if (mode === VIEW) return; // Prevent changes in VIEW mode

//     const newValue = checked ? AccessRightEnum.Allowed : AccessRightEnum.NotAllowed;
//     const newData = updateAccessRight(data, key, column, newValue);
//     setData(newData);
//   };

//   const toggleExpand = (key: string) => {
//     setExpandedKeys((prevExpandedKeys) =>
//       prevExpandedKeys.includes(key) ? prevExpandedKeys.filter((k) => k !== key) : [...prevExpandedKeys, key],
//     );
//   };

//   const renderChildModules: any = (childModules: IModuleData[]) => {
//     return childModules?.map((child) => ({
//       ...child,
//       key: child.menu_key,
//       children: child.childModules ? renderChildModules(child.childModules) : undefined,
//     }));
//   };

//   const dataSource = data.map((item) => ({
//     ...item,
//     key: item.menu_key,
//     children: item.childModules ? renderChildModules(item.childModules) : undefined,
//   }));

//   // TODO: Refactor this - call on particular condition or inside use effect
//   getAccessRightsData(data);

//   return (
//     <Table
//       columns={accessRightsColumns(handleCheckboxChange, expandedKeys, mode)}
//       dataSource={dataSource}
//       expandable={{
//         expandedRowKeys: expandedKeys,
//         onExpand: (expanded, record) => toggleExpand(record.key),
//         expandIcon: ({ expanded, onExpand, record }) =>
//           record.childModules ? (
//             <span onClick={(e) => onExpand(record, e)} style={{ cursor: "pointer", marginRight: 8 }}>
//               {expanded ? <DownOutlined /> : <RightOutlined />}
//             </span>
//           ) : null,
//       }}
//       pagination={false}
//       rowKey="key"
//     />
//   );
// };

// export default AccessRightsTable;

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
    <Table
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
  );
};

export default AccessRightsTable;

// import React, { useState } from "react";

// import { AntdFlex, AntdTable } from "@/core/AntdWrappers";
// import { DownOutlined, RightOutlined } from "@/core/AntdIconsWrappers";

// import { accessRightsColumns } from "./AccessRightsTypes";
// // import { IModuleData } from "./AccessRightsTypes";

// // Initial Access Rights Data (This should be replaced with the actual data after transformation)
// import { initialAccessRightsData } from "./AccessRightsModules";
// import { AccessRightEnum } from "./FormatAccessRights";

// // Updated IAccessRightsTable interface
// interface IAccessRightsTable {
//   getAccessRightsData?: (data: IModuleData[]) => void;
//   mode: "view" | "edit";
//   accessRigthsData: IModuleData[];
// }

// export interface IModuleData {
//   key: string;
//   title: string;
//   isParent: boolean;
//   childModules?: IModuleData[];
//   can_view: AccessRightEnum;
//   can_create: AccessRightEnum;
//   can_update: AccessRightEnum;
//   can_delete: AccessRightEnum;
//   can_verify: AccessRightEnum;
//   can_freeze: AccessRightEnum;
//   can_unfreeze: AccessRightEnum;
//   can_administrative: AccessRightEnum;
// }

// const AccessRightsTable: React.FC<IAccessRightsTable> = ({
//   getAccessRightsData = () => {},
//   mode,
//   accessRigthsData,
// }) => {
//   // const [data, setData] = useState<IModuleData[]>(accessRigthsData || initialAccessRightsData);
//   const [data, setData] = useState<IModuleData[]>(accessRigthsData || initialAccessRightsData);
//   const [expandedKeys, setExpandedKeys] = useState<string[]>([]);

//   console.log("Access rights mode --------", mode);
//   console.log("data inside access rights table", accessRigthsData);

//   // Note: this returns access rights data object from here
//   getAccessRightsData(data);

//   // Updated handleCheckboxChange to work with AccessRightEnum
//   const handleCheckboxChange = (checked: boolean, key: string, column: keyof IModuleData) => {
//     const newData = data.map((item) => {
//       if (item.key === key) {
//         return {
//           ...item,
//           [column]: checked ? AccessRightEnum.Allowed : AccessRightEnum.NotAllowed,
//         };
//       }
//       if (item.childModules) {
//         return {
//           ...item,
//           childModules: item.childModules.map((childItem) => {
//             if (childItem.key === key) {
//               return {
//                 ...childItem,
//                 [column]: checked ? AccessRightEnum.Allowed : AccessRightEnum.NotAllowed,
//               };
//             }
//             return childItem;
//           }),
//         };
//       }
//       return item;
//     });
//     setData(newData);
//   };

//   const toggleExpand = (key: string) => {
//     if (expandedKeys.includes(key)) {
//       setExpandedKeys(expandedKeys.filter((k) => k !== key));
//     } else {
//       setExpandedKeys([...expandedKeys, key]);
//     }
//   };

//   const renderChildModules = (childModules: IModuleData[]): IModuleData[] => {
//     return childModules.map((child) => ({
//       ...child,
//       children: child.childModules ? renderChildModules(child.childModules) : undefined,
//     }));
//   };

//   const dataSource = data.map((item) => ({
//     ...item,
//     children: item.childModules ? renderChildModules(item.childModules) : undefined,
//   }));

//   // to check access rights data in console
//   console.log("Access rights data =", data);

//   return (
//     <AntdFlex className="flex-1 ovf-y">
//       <AntdTable
//         columns={accessRightsColumns(handleCheckboxChange, expandedKeys)}
//         dataSource={dataSource}
//         expandable={{
//           indentSize: 24,
//           expandedRowKeys: expandedKeys,
//           onExpand: (expanded, record) => toggleExpand(record.key),
//           expandIcon: ({ expanded, onExpand, record }) =>
//             record.isParent ? (
//               <>
//                 <span onClick={(e) => onExpand(record, e)} style={{ cursor: "pointer", marginRight: 8 }}>
//                   {expanded ? <DownOutlined /> : <RightOutlined />}
//                 </span>
//                 <span>{record.title}</span>
//               </>
//             ) : null,
//         }}
//         pagination={false}
//         rowKey="key"
//         className="rs-org-table wp100"
//       />
//     </AntdFlex>
//   );
// };

// export default AccessRightsTable;
