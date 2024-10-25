/* eslint-disable @typescript-eslint/no-explicit-any */
import { ReactNode } from "react";
import { ColumnsType, TablePaginationConfig } from "antd/es/table";
import { AntdTable } from "@/core/AntdWrappers";
import CustomSpinner from "@/shared/CustomSpinner";

import { IsubFacultyData } from "@/features/Settings/settings";
import { IAdminColumn, IAdminItem } from "@/features/Settings/Admins/admins";
import { ITermDataTransformed, ItermDuration } from "@/features/Settings/TermDuration/termDuration";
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
import {
  IClassDetailData,
  IComponents,
  IPlacementData,
  IProgramColumns,
  IProgramStructureItem,
  ITermTypeData,
} from "@/features/Settings/AcademicMasters/ProgramStructures/programStructure";
import {
  IAppointmentData,
  IDesignationData,
  IGenderData,
} from "@/features/Employees/EmployeesSettings/Masters/employee_masters";
import { ICustomTableComponents, ITableData } from "@/features/Employees/EmployeesSettings/FormFields/formfields";
import { IAcademicYear } from "@/features/Settings/AcademicYear/utils";
import { IAcademicDetails } from "@/features/Settings/AcademicYear/academicYear";
import { IEmployeeColumns } from "@/features/Employees/EmployeesRecords/employeeRecord";

import "./style.scss";
import { IErpCoordinatorData } from "@/features/Settings/ErpCoordinator/ErpCoordinator";
import { IEmployeeLoginColumns } from "@/features/Employees/EmployeeLogins/EmployeeLogins";
import { IModuleData } from "@/features/Settings/ApprovalBasedModule/ApprovalBasedModule";
import {
  ICourseCategoryData,
  IElectiveSpecializationData,
  IResultToolTypeData,
} from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";
import { IBoardOfStudies } from "@/features/Settings/BoardOfStudies/BoardOfStudies";
import { IProgramListing } from "@/features/Settings/Programs/program";
import {
  IDifficultyLevelApiResponseData,
  IQuestionBankApiResponseData,
} from "@/features/Academics/QuestionBank/QuestionBank";
import { IToolColumns } from "@/features/Academics/EvaluationTools/Tools/Tools";
import { IPositionColumnData } from "@/features/Settings/AccessRights/Positions/Positions";
import {
  IHonorsColumns,
  IMinorColumns,
} from "@/features/Academics/ProgramManagement/CurriculumScheme/CurriculumScheme";
import { ICasteColumns } from "@/features/Employees/EmployeesSettings/Masters/Castes/Castes";
import { ICasteCategoryColumns } from "@/features/Employees/EmployeesSettings/Masters/CasteCategories/CasteCategories";
import { ISalutationColumns } from "@/features/Employees/EmployeesSettings/Masters/Salutations/Salutations";
import { IMotherTongueColumns } from "@/features/Employees/EmployeesSettings/Masters/MotherTongues/MotherTongues";
import { IReligionColumns } from "@/features/Employees/EmployeesSettings/Masters/Religions/Religions";
import { IMaritalStatusColumns } from "@/features/Employees/EmployeesSettings/Masters/MaritalStatus/MaritalStatus";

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
  | IAcademicYear
  | IBankAccount
  | IAdminItem
  | IAllAccounts
  | IFacultyData
  | IProgramRequirement
  | IProgramStructureItem
  | IProgramColumns
  | IEducationalUnitResponse
  | IDepartment
  | IDepartmentAttributes
  | IGenderData
  | IDesignationData
  | IAppointmentData
  | ITableData
  | IClassDetailData
  | ITermDataTransformed
  | IEmployeeColumns
  | ITermTypeData
  | IErpCoordinatorData
  | ICourseCategoryData
  | IEmployeeLoginColumns
  | IElectiveSpecializationData
  | IResultToolTypeData
  | IPlacementData
  | IBoardOfStudies
  | IModuleData
  | IResultToolTypeData
  | IQuestionBankApiResponseData
  | IDifficultyLevelApiResponseData
  | IToolColumns
  | IProgramListing
  | IPositionColumnData
  | IMinorColumns
  | IHonorsColumns
  | IPositionColumnData
  | ISalutationColumns
  | IMotherTongueColumns
  | IReligionColumns
  | ICasteColumns
  | ICasteCategoryColumns
  | IMaritalStatusColumns;

interface ISortTableProps<T extends ICommonType> {
  isLoading?: boolean;
  components?: IComponents | ICustomTableComponents;
  rowClassName?: (record: T) => string;
  dataSource: T[];
  columns: ColumnsType<T>;
  scroll?: { y?: number | string; x?: number | true | string };
  onRow?: (record?: any) => { onClick: () => void };
  footer?: () => ReactNode;
  className?: string;
  isPagination?: false | TablePaginationConfig | undefined;
  tableTitle?: string;
  bordered?: boolean;
  rowSelection?: any; // TODO: type
  onChange?: any; // TODO: type
}

export const CustomTable = <T extends ICommonType>({
  isLoading = false,
  components,
  rowClassName,
  className,
  footer,
  dataSource,
  columns,
  onRow,
  isPagination,
  tableTitle,
  rowSelection,
  onChange,
  bordered,
  scroll = { x: true, y: "true" },
  ...otherProps
}: ISortTableProps<T>) => {
  return (
    <AntdTable
      loading={{ indicator: <CustomSpinner />, spinning: isLoading }}
      className={`rs-org-table rs-org-scroll-table ${className}`}
      scroll={scroll}
      components={components}
      rowClassName={rowClassName}
      rowSelection={rowSelection}
      onChange={onChange}
      pagination={isPagination}
      footer={footer}
      title={tableTitle ? () => <>{tableTitle}</> : undefined}
      dataSource={dataSource}
      columns={columns}
      onRow={onRow}
      bordered={bordered}
      {...otherProps}
    />
  );
};
