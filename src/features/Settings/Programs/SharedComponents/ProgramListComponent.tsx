import React from "react";

import { AntdFlex } from "@/core/AntdWrappers";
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
}

const ProgramListComponent: React.FC<IProgramListComponent> = ({
  type,
  programList,
  organisationType,
  departmentsList,
  programTypesList,
}) => {
  return (
    <AntdFlex className="flex-1 ovf-y">
      <CustomTable
        isLoading={false}
        dataSource={programList}
        columns={departmentLevelProgramColumns(type, organisationType, departmentsList, programTypesList)}
        scroll={{ x: true }}
      />
    </AntdFlex>
  );
};

export default ProgramListComponent;
