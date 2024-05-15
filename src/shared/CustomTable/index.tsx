import React from "react";
import { Table } from "antd";
import { ColumnsType, TablePaginationConfig } from "antd/es/table";

import CustomSpinner from "@/shared/CustomSpinner";

import { IsubFacultyData, IAcademicDetails } from "@/features/Settings/settings";
import { IAdminItem } from "@/features/Settings/Admins/admins";
import { ItermDuration } from "@/features/Settings/TermDuration/termDuration";
import { IAllAccounts } from "@/features/LandingPage/LandingPage";
import { IUser } from "@/features/LandingPage/LandingPage";
import { IDepartmentColumn, INonAcaDemicDepartmentColumn } from "@/features/Settings/Departments/department";

type ICommonType =
  | IsubFacultyData
  | ItermDuration
  | IAcademicDetails
  | IAdminItem
  | IAllAccounts
  | IAcademicDetails
  | IUser
  | IDepartmentColumn
  | INonAcaDemicDepartmentColumn
  | IUser
  | IDepartmentColumn
  | INonAcaDemicDepartmentColumn;

interface ISortTableProps<T> {
  isLoading?: boolean;
  dataSource: T[];
  columns: ColumnsType<T>;
  scroll?: { y: number | string };
  onRow?: () => { onClick: () => void };
  className?: string;
  isPagination?: false | TablePaginationConfig | undefined;
}

export const CustomTable: React.FC<ISortTableProps<ICommonType>> = ({
  isLoading = false,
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
      loading={{ indicator: <CustomSpinner />, spinning: isLoading }}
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
