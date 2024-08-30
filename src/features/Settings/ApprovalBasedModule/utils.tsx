import { EditOutlined } from "@ant-design/icons";
import { Button, Tooltip } from "antd";
import { AntdTag } from "@/core/AntdWrappers";
import { ColumnsType } from "antd/lib/table";

// Define the data structure for module data
export interface IModuleData {
  key: string;
  moduleName: string;
  requester: string[];
  approver: string[];
  issuer: string[];
}

// Define the columns for the table
type HandleEditClick = (record: IModuleData) => void;

// export const approvalBasedColumns = (handleEditClick: HandleEditClick): ColumnsType<IModuleData> => [
//   {
//     title: "Module Name",
//     dataIndex: "moduleName",
//     key: "moduleName",
//   },
//   {
//     title: "Requester",
//     dataIndex: "requester",
//     key: "requester",
//     render: (names: string[] = []) => (
//       <span>
//         <AntdTag>{names[0]}</AntdTag>
//         {names.length > 1 && (
//           <Tooltip title={names.join(", ")} placement="topLeft">
//             <AntdTag>{`+${names.length - 1}`}</AntdTag>
//           </Tooltip>
//         )}
//       </span>
//     ),
//   },
//   {
//     title: "Approver",
//     dataIndex: "approver",
//     key: "approver",
//     render: (names: string[] = []) => (
//       <AntdTag>{names.length > 1 ? `${names[0]} +${names.length - 1}` : names[0]}</AntdTag>
//     ),
//   },
//   {
//     title: "Issuer",
//     dataIndex: "issuer",
//     key: "issuer",
//     render: (names: string[] = []) => (
//       <AntdTag>{names.length > 1 ? `${names[0]} +${names.length - 1}` : names[0]}</AntdTag>
//     ),
//   },
//   {
//     title: "Action",
//     key: "action",
//     render: (record: IModuleData) => <Button icon={<EditOutlined />} onClick={() => handleEditClick(record)} />,
//   },
// ];

export const approvalBasedColumns = (handleEditClick: HandleEditClick): ColumnsType<IModuleData> => [
  {
    title: "Module Name",
    dataIndex: "moduleName",
    key: "moduleName",
  },
  {
    title: "Requester",
    dataIndex: "requester",
    key: "requester",
    render: (names: string[] = []) => (
      <span>
        <AntdTag>{names[0]}</AntdTag>
        {names.length > 1 && (
          <Tooltip title={names.join(", ")} placement="topLeft">
            <AntdTag>{`+${names.length - 1}`}</AntdTag>
          </Tooltip>
        )}
      </span>
    ),
  },
  {
    title: "Approver",
    dataIndex: "approver",
    key: "approver",
    render: (names: string[] = []) => (
      <span>
        <AntdTag>{names[0]}</AntdTag>
        {names.length > 1 && (
          <Tooltip title={names.join(", ")} placement="topLeft">
            <AntdTag>{`+${names.length - 1}`}</AntdTag>
          </Tooltip>
        )}
      </span>
    ),
  },
  {
    title: "Issuer",
    dataIndex: "issuer",
    key: "issuer",
    render: (names: string[] = []) => (
      <span>
        <AntdTag>{names[0]}</AntdTag>
        {names.length > 1 && (
          <Tooltip title={names.join(", ")} placement="topLeft">
            <AntdTag>{`+${names.length - 1}`}</AntdTag>
          </Tooltip>
        )}
      </span>
    ),
  },
  {
    title: "Action",
    key: "action",
    render: (record: IModuleData) => <Button icon={<EditOutlined />} onClick={() => handleEditClick(record)} />,
  },
];
