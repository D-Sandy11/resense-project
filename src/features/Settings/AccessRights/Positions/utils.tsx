// import { UniqueIdentifier } from "@dnd-kit/core";
import { Key } from "react";

import { DragHandle } from "@/shared/CustomDraggableRowsTable";

import translator from "@/i18n/translator";

import { ACTIVE, DELETE, EDIT, INACTIVE } from "@/features/Settings/constants";
import { DEPARTMENT_LEVEL, INSTITUTE_LEVEL } from "./constants";
import { ColumnsType, ColumnType } from "antd/es/table";
import { IPositionData, IPositionReorder } from "./Positions";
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

export const positionColumn = (): ColumnType<IPositionData>[] => [
  { title: "Position", dataIndex: ["attributes", "name"] },
  {
    title: "Position Type",
    dataIndex: ["attributes", "position_type"],
    filters: [
      { text: translator("accessRights.positions.instituteLevel"), value: INSTITUTE_LEVEL },
      { text: translator("accessRights.positions.deptLevel"), value: DEPARTMENT_LEVEL },
    ],
    // Casting value to string as we know it's a string in our case
    onFilter: (value: boolean | Key, record: IPositionData) => record.attributes.position_type === (value as string),
  },
  {
    title: "Status",
    dataIndex: ["attributes", "status"],
    filters: [
      { text: translator("table.active"), value: ACTIVE },
      { text: translator("table.inactive"), value: INACTIVE },
    ],
    // Casting value to string as we know it's a string in our case
    onFilter: (value: boolean | Key, record: IPositionData) => record.attributes.status === (value as string),
  },
  {
    title: "",
    dataIndex: "action",
    key: "action",
    align: "center",
    render: (_: string, item: IPositionData) => <PositionsActionPopOverContainer rowData={item} />,
  },
];

export const draggablePositionColumns: ColumnsType<IPositionReorder> = [
  { title: "Position", dataIndex: "position" },
  {
    title: "Position Type",
    dataIndex: "position_type",
  },
  {
    title: "Status",
    dataIndex: "status",
  },
  { key: "sort", align: "center", width: 80, render: () => <DragHandle /> },
];
