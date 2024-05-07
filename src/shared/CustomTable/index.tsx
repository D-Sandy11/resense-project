import React from "react";
import { Table } from "antd";
import { ColumnsType, TablePaginationConfig } from "antd/es/table";
import { IsubFacultyData, IAcademicDetails } from "@/features/Settings/settings";
import { ItermDuration } from "@/features/Settings/TermDuration/termDuration";

type ICommonType = IsubFacultyData | ItermDuration | IAcademicDetails;

interface ISortTableProps<T> {
  dataSource: T[];
  columns: ColumnsType<T>;
  scroll?: { y: number | string };
  onRow?: () => { onClick: () => void };
  className?: string;
  isPagination: false | TablePaginationConfig | undefined;
}

export const CustomTable: React.FC<ISortTableProps<ICommonType>> = ({
  dataSource,
  columns,
  scroll,
  onRow,
  isPagination,
  ...otherProps
}) => {
  return (
    <Table
      pagination={isPagination}
      dataSource={dataSource}
      columns={columns}
      scroll={scroll}
      onRow={onRow}
      {...otherProps}
    />
  );
};
