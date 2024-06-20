import React from "react";
import { ColumnsType, TablePaginationConfig } from "antd/es/table";

import { AntdTable } from "@/core/AntdWrappers";
import CustomSpinner from "@/shared/CustomSpinner";

import { IsubFacultyData, IAcademicDetails } from "@/features/Settings/settings";
import { IAdminColumn, IAdminItem } from "@/features/Settings/Admins/admins";
import { ItermDuration } from "@/features/Settings/TermDuration/termDuration";
import {
  IDepartmentColumn,
  INonAcaDemicDepartmentColumn,
  IDepartment,
  IDepartmentAttributes,
} from "@/features/Settings/Departments/department";
import { IAllAccounts, IUser } from "@/features/LandingPage/LandingPage";
import { IBankAccount } from "@/features/Settings/BankAccounts/AddBankAccount";
import { IFacultyData } from "@/features/Settings/AcademicMasters/FacultyOfStudy/faculty";
import { IProgramRequirement } from "@/features/Settings/AcademicMasters/ProgramAdditionalRequirement/requirement";
import { IEducationalUnitResponse } from "@/features/Settings/EducationalUnit/educational";
import { IProgramStructureItem } from "@/features/Settings/AcademicMasters/ProgramStructures/programStructure";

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
  | INonAcaDemicDepartmentColumn
  | IAdminColumn
  | IUser
  | IBankAccount
  | IAdminItem
  | IAllAccounts
  | IFacultyData
  | IProgramRequirement
  | IProgramStructureItem
  | IEducationalUnitResponse
  | IDepartment
  | IDepartmentAttributes;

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
    <AntdTable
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
