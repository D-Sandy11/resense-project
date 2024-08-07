/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { AntdFlex } from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";
import { departmentLevelProgramColumns } from "../../utils";

const ProgramListComponent: React.FC<any> = ({ programList }) => {
  console.log(programList);

  return (
    <AntdFlex className="flex-1 ovf-y">
      <CustomTable
        isLoading={false}
        isPagination={false}
        dataSource={programList?.data}
        columns={departmentLevelProgramColumns()}
        scroll={{ x: true }}
      />
    </AntdFlex>
  );
};

export default ProgramListComponent;
