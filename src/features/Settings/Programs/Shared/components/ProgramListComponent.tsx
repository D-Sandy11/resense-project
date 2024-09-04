import React from "react";

import { CustomTable } from "@/shared/CustomTable";
import { programColumns } from "../../utils";
import { IProgramListing } from "../../program";
import { ISelectOption } from "../../../settings";

interface IProgramListComponent {
  type: string;
  programList: IProgramListing[];
  organisationType: string;
  departmentsList: ISelectOption[];
  programTypesList: ISelectOption[];
  handleRowClick: (record: IProgramListing) => void;
  isDepartment: boolean;
  isLoading: boolean;
}

const ProgramListComponent: React.FC<IProgramListComponent> = ({
  type,
  programList,
  organisationType,
  departmentsList,
  programTypesList,
  handleRowClick,
  isDepartment,
  isLoading,
}) => {
  return (
    <CustomTable
      isLoading={isLoading}
      dataSource={programList}
      columns={programColumns(type, organisationType, departmentsList, programTypesList, isDepartment)}
      scroll={{ x: true, y: "true" }}
      className="wp100 pt-1 rs-org-scroll-table"
      onRow={(record: IProgramListing) => ({
        onClick: () => handleRowClick(record),
        style: { cursor: "pointer" }, // Change cursor to pointer
      })}
    />
  );
};

export default ProgramListComponent;
