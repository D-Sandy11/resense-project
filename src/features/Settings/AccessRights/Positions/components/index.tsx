import { AntdFlex, AntdTypography } from "@/core/AntdWrappers";
import { ACTIVE, INACTIVE } from "@/features/Settings/constants";
import translator from "@/i18n/translator";
import CustomDraggableRowTable, { DragHandle } from "@/shared/CustomDraggableRowsTable";
import { UniqueIdentifier } from "@dnd-kit/core";
import React, { useState } from "react";

const { Title } = AntdTypography;

interface IDataType {
  [key: string]: UniqueIdentifier;
  designation: string;
}

// use DragHandle component exported from this file
const draggableoColumns: ColumnsType<IDataType> = [
  { title: "Designation", dataIndex: "designation" },
  { title: "Position Type", dataIndex: "designation" },
  {
    title: "Status",
    dataIndex: "designation",
    filters: [
      { text: translator("table.active"), value: ACTIVE },
      { text: translator("table.inactive"), value: INACTIVE },
    ],
    onFilter: (value, record) => record.attributes.status === value,
  },
  { key: "sort", align: "center", width: 80, render: () => <DragHandle /> },
];

// this initial data maybe hardcoded in ui or coming from backend through api
const initialData: IDataType[] = [
  { key: "1", designation: "Director" },
  { key: "2", designation: "Principal" },
  { key: "3", designation: "Professor" },
];

const PositionsComponent: React.FC = () => {
  const [data, setData] = useState<IDataType[]>(initialData);

  const handleRowReorder = (reorderedData: IDataType[]) => {
    // here we'll get our table data in reorderedData variable
    setData(reorderedData);
  };

  return (
    <AntdFlex vertical gap={16} className="flex-1 ovf-y mt-2">
      <AntdFlex justify="space-between" className="rs-sub-page-head">
        <AntdFlex gap="small" align="center">
          <Title level={5} className="fw-bold  ml-2">
            {translator("accessRights.positions.positions")}
          </Title>
        </AntdFlex>
      </AntdFlex>
      <CustomDraggableRowTable<IDataType>
        data={initialData}
        columns={draggableoColumns}
        rowKey="key"
        onRowReorder={handleRowReorder}
      />
    </AntdFlex>
  );
};

export default PositionsComponent;
