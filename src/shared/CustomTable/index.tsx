import { ColumnsType, TablePaginationConfig } from "antd/es/table";
import { AntdTable } from "@/core/AntdWrappers";
import CustomSpinner from "@/shared/CustomSpinner";

import { IsubFacultyData, IAcademicDetails } from "@/features/Settings/settings";
import { IAdminColumn, IAdminItem } from "@/features/Settings/Admins/admins";
import { ItermDuration } from "@/features/Settings/TermDuration/termDuration";
import { IAllAccounts, IUser } from "@/features/LandingPage/LandingPage";
import { IBankAccount } from "@/features/Settings/BankAccounts/AddBankAccount";
import { IFacultyData } from "@/features/Settings/AcademicMasters/FacultyOfStudy/faculty";
import { IProgramRequirement } from "@/features/Settings/AcademicMasters/ProgramAdditionalRequirement/requirement";
import { IEducationalUnitResponse } from "@/features/Settings/EducationalUnit/educational";
import { IProgramStructureItem } from "@/features/Settings/AcademicMasters/ProgramStructures/programStructure";
import {
  IAppointmentData,
  IDesignationData,
  IGenderData,
} from "@/features/Employees/EmployeesSettings/Masters/employee_masters";
import { ICustomTableComponents, ITableData } from "@/features/Employees/EmployeesSettings/FormFields/formfields";

import "./style.scss";

type ICommonType =
  | IsubFacultyData
  | ItermDuration
  | IAcademicDetails
  | IAdminColumn
  | IUser
  | IBankAccount
  | IAdminItem
  | IAllAccounts
  | IFacultyData
  | IProgramRequirement
  | IProgramStructureItem
  | IEducationalUnitResponse
  | IGenderData
  | IDesignationData
  | IAppointmentData
  | ITableData;

interface ISortTableProps<T extends ICommonType> {
  isLoading?: boolean;
  dataSource: T[];
  columns: ColumnsType<T>;
  scroll?: { y: number | string };
  onRow?: () => { onClick: () => void };
  className?: string;
  isPagination?: false | TablePaginationConfig | undefined;
  tableTitle?: string;
  components?: ICustomTableComponents;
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
  components,
  ...otherProps
}: ISortTableProps<T>) => {
  return (
    <AntdTable
      loading={{ indicator: <CustomSpinner />, spinning: isLoading }}
      className={`rs-org-table wp100 ${className}`}
      scroll={scroll}
      pagination={isPagination}
      title={tableTitle ? () => <>{tableTitle}</> : undefined}
      dataSource={dataSource}
      columns={columns}
      onRow={onRow}
      components={components}
      {...otherProps}
    />
  );
};
