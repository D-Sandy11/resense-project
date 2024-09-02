/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { AntdFlex } from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";
import { departmentLevelProgramColumns } from "../utils";

const ProgramListComponent: React.FC<any> = ({ type, programList, organisationType, departmentsList }) => {
  return (
    <AntdFlex className="flex-1 ovf-y">
      <CustomTable
        isLoading={false}
        dataSource={programList}
        columns={departmentLevelProgramColumns(type, organisationType, departmentsList)}
        scroll={{ x: true }}
      />
    </AntdFlex>
  );
};

export default ProgramListComponent;
