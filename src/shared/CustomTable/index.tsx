import React from "react";
import { Table } from "antd";

import { ColumnsType, TablePaginationConfig } from "antd/es/table";
import { IsubFacultyData, IAcademicDetails } from "@/features/Settings/settings";
import { IAdminColumn } from "@/features/Settings/Admins/admins";
import { ItermDuration } from "@/features/Settings/TermDuration/termDuration";
import { IUser } from "@/features/LandingPage/LandingPage";
import { IDepartmentColumn, INonAcaDemicDepartmentColumn } from "@/features/Settings/Departments/department";

type ICommonType =
  | IsubFacultyData
  | ItermDuration
  | IAcademicDetails
  | IAdminColumn
  | IUser
  | IDepartmentColumn
  | INonAcaDemicDepartmentColumn;

interface ISortTableProps<T> {
  dataSource: T[];
  columns: ColumnsType<T>;
  scroll?: { y: number | string };
  onRow?: () => { onClick: () => void };
  className?: string;
  isPagination: false | TablePaginationConfig | undefined;
}

export const CustomTable: React.FC<ISortTableProps<ICommonType>> = ({
  className,
  dataSource,
  columns,
  scroll,
  onRow,
  isPagination,
  ...otherProps
}) => {
  return (
    <Table
      className={className}
      pagination={isPagination}
      dataSource={dataSource}
      columns={columns}
      scroll={scroll}
      onRow={onRow}
      {...otherProps}
    />
  );
};
