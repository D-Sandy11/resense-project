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
import { IAppointmentData, IDesignationData, IGenderData } from "@/features/EmployeesSettings/Masters/employee_masters";

import "./style.scss";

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
  | IDepartmentAttributes
  | IGenderData
  | IDesignationData
  | IAppointmentData;

interface ISortTableProps<T extends ICommonType> {
  isLoading?: boolean;
  dataSource: T[];
  columns: ColumnsType<T>;
  scroll?: { y: number | string };
  onRow?: () => { onClick: () => void };
  className?: string;
  isPagination?: false | TablePaginationConfig | undefined;
  tableTitle?: string;
}

export const CustomTable = <T extends ICommonType>({
  isLoading = false,
  className,
  dataSource,
  columns,
  scroll,
  onRow,
  isPagination,
  tableTitle,
  ...otherProps
}: ISortTableProps<T>) => {
  return (
    <AntdTable
      loading={{ indicator: <CustomSpinner />, spinning: isLoading }}
      className={`rs-org-table wp100 ${className}`}
      scroll={scroll}
      pagination={isPagination}
      title={tableTitle ? () => <span>{tableTitle}</span> : undefined}
      dataSource={dataSource}
      columns={columns}
      onRow={onRow}
      {...otherProps}
    />
  );
};
