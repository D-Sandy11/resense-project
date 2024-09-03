import React from "react";

import { CustomTable } from "@/shared/CustomTable";
import { departmentLevelProgramColumns } from "../utils";
import { IProgramListing } from "../program";
import { ISelectOption } from "../../settings";

interface IProgramListComponent {
  type: string;
  programList: IProgramListing[];
  organisationType: string;
  departmentsList: ISelectOption[];
  programTypesList: ISelectOption[];
  handleRowClick: (record: IProgramListing) => void;
}

const ProgramListComponent: React.FC<IProgramListComponent> = ({
  type,
  programList,
  organisationType,
  departmentsList,
  programTypesList,
  handleRowClick,
}) => {
  return (
    <CustomTable
      isLoading={false}
      dataSource={programList}
      columns={departmentLevelProgramColumns(type, organisationType, departmentsList, programTypesList)}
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
