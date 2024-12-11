import { Button, Tooltip } from "antd";
import { AntdTag } from "@/core/AntdWrappers";
import { ColumnsType } from "antd/lib/table";
import { IModuleData } from "./ApprovalBasedModule";
import HTMLReactParser from "html-react-parser/lib/index";
import { EDIT, PLUSICON } from "@/assets/all-svg";

// Define the columns for the table
type HandleEditClick = (record: IModuleData) => void;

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
    render: (record: IModuleData) => (
      <Tooltip
        title={
          record?.requester?.length === 0 && record.approver.length === 0 && record.issuer.length === 0 ? "Set" : "Edit"
        }
      >
        <Button
          type="text"
          icon={
            record?.requester?.length === 0 && record.approver.length === 0 && record.issuer.length === 0 ? (
              <PLUSICON />
            ) : (
              HTMLReactParser(EDIT)
            )
          }
          onClick={() => handleEditClick(record)}
        />
      </Tooltip>
    ),
  },
];
