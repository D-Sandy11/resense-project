import { ColumnsType, TablePaginationConfig } from "antd/es/table";

import { AntdTable } from "@/core/AntdWrappers";
import CustomSpinner from "@/shared/CustomSpinner";

import { IsubFacultyData } from "@/features/Settings/settings";
import { IAdminColumn, IAdminItem } from "@/features/Settings/Admins/admins";
import { ItermDuration } from "@/features/Settings/TermDuration/termDuration";
import { IAllAccounts, IUser } from "@/features/LandingPage/LandingPage";
import { IBankAccount } from "@/features/Settings/BankAccounts/AddBankAccount";
import { IFacultyData } from "@/features/Settings/AcademicMasters/FacultyOfStudy/faculty";
import { IProgramRequirement } from "@/features/Settings/AcademicMasters/ProgramAdditionalRequirement/requirement";
import { IEducationalUnitResponse } from "@/features/Settings/EducationalUnit/educational";
import { IProgramStructureItem } from "@/features/Settings/AcademicMasters/ProgramStructures/programStructure";
import { IAppointmentData, IDesignationData, IGenderData } from "@/features/EmployeesSettings/Masters/employee_masters";
import { IAcademicYear } from "@/features/Settings/AcademicYear/utils";
import { IAcademicDetails } from "@/features/Settings/AcademicYear/academicYear";

type ICommonType =
  | IsubFacultyData
  | ItermDuration
  | IAcademicDetails
  | IAdminColumn
  | IUser
  | IAcademicYear
  | IBankAccount
  | IAdminItem
  | IAllAccounts
  | IFacultyData
  | IProgramRequirement
  | IProgramStructureItem
  | IEducationalUnitResponse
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
}

export const CustomTable = <T extends ICommonType>({
  isLoading = false,
  className,
  dataSource,
  columns,
  scroll,
  onRow,
  isPagination,
  ...otherProps
}: ISortTableProps<T>) => {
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
