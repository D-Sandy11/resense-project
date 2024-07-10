import React from "react";
import { AntdFlex } from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";
import { departmentLevelProgramColumns, departmentLevelProgramData } from "../../utils";

const ProgramListComponent: React.FC = () => {
  return (
    <AntdFlex className="flex-1 ovf-y">
      <CustomTable
        isLoading={false}
        isPagination={false}
        dataSource={departmentLevelProgramData || []}
        columns={departmentLevelProgramColumns()}
      />
    </AntdFlex>
  );
};

export default ProgramListComponent;
