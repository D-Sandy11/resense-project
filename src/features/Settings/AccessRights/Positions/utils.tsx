// import { UniqueIdentifier } from "@dnd-kit/core";

import { DragHandle } from "@/shared/CustomDraggableRowsTable";

import translator from "@/i18n/translator";

import { ACTIVE, DELETE, EDIT, INACTIVE } from "@/features/Settings/constants";
import { DEPARTMENT_LEVEL, INSTITUTE_LEVEL } from "./constants";
import { ColumnsType } from "antd/es/table";
import { IDataType, IPositionData } from "./Positions";
import PositionsActionPopOverContainer from "./containers/PositionsActionPopOverContainer";
import { IAction } from "@/shared/CustomActionPopover/customActionPopover";

export const positionsInitialValues = {
  positionName: "",
  positionType: "",
};

// actions listing array
export const getPositionsActionListArray = (isSeeded: boolean = false): IAction[] => {
  const actionList: IAction[] = [
    {
      key: EDIT,
      value: "modal.edit",
      modalTitle: translator("accessRights.modal.editPosition"),
    },
    {
      key: DELETE,
      value: "modal.delete",
      modalTitle: translator("accessRights.modal.deletePosition"),
    },
  ];

  if (isSeeded) {
    return actionList.filter((ele) => ele.key !== DELETE);
  } else {
    return actionList;
  }
};

export const positionColumn = () => [
  { title: "Position", dataIndex: ["attributes", "name"] },
  {
    title: "Position Type",
    dataIndex: ["attributes", "position_type"],
    filters: [
      { text: translator("accessRights.positions.instituteLevel"), value: INSTITUTE_LEVEL },
      { text: translator("accessRights.positions.deptLevel"), value: DEPARTMENT_LEVEL },
    ],
    onFilter: (value: string, record: IPositionData) => record.attributes.position_type === value,
  },
  {
    title: "Status",
    dataIndex: ["attributes", "status"],
    filters: [
      { text: translator("table.active"), value: ACTIVE },
      { text: translator("table.inactive"), value: INACTIVE },
    ],
    onFilter: (value: string, record: IPositionData) => record.attributes.status === value,
  },
  {
    title: translator("employeeMasters.action"),
    dataIndex: "action",
    key: "action",
    render: (_: string, item: IPositionData) => <PositionsActionPopOverContainer rowData={item} />,
  },
];

export const draggablePositionColumns: ColumnsType<IDataType> = [
  { title: "Position", dataIndex: "position" },
  {
    title: "Position Type",
    dataIndex: "positionType",
  },
  {
    title: "Status",
    dataIndex: "status",
  },
  { key: "sort", align: "center", width: 80, render: () => <DragHandle /> },
];
