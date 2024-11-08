import React from "react";

import { CustomTable } from "@/shared/CustomTable";
import { programColumns } from "../../utils";
import { IProgramListing } from "../../program";
import { ISelectOption } from "../../../settings";
import { AntdInput } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import { SearchOutlined } from "@/core/AntdIconsWrappers";
import { themeConfig } from "@/ThemeConfig";

interface IProgramListComponent {
  type: string;
  programList: IProgramListing[];
  organisationType: string;
  departmentsList: ISelectOption[];
  programTypesList: ISelectOption[];
  handleRowClick: (record: IProgramListing) => void;
  isDepartment: boolean;
  isLoading: boolean;
  handleonProgramSearch: (value: string) => void;
  educationalUnitOptions: ISelectOption[];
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
  handleonProgramSearch,
  educationalUnitOptions,
}) => {
  return (
    <>
      <AntdInput
        className="rs-search-box m-0.5 fs-3 py-0.5 rs-search-box-clear"
        placeholder={translator("settings.program.searchPlaceholder")}
        prefix={<SearchOutlined className="mr-0.25" style={{ color: themeConfig.token.secondaryGrey }} />}
        onChange={(e) => handleonProgramSearch(e.target.value)}
        allowClear
      />
      <CustomTable
        isLoading={isLoading}
        dataSource={programList}
        columns={programColumns(
          type,
          organisationType,
          departmentsList,
          programTypesList,
          isDepartment,
          educationalUnitOptions,
        )}
        scroll={programList.length == 0 ? { x: "false" } : { x: true, y: "false" }}
        className="wp100 p-0.5"
        onRow={(record: IProgramListing) => ({
          onClick: () => handleRowClick(record),
          style: { cursor: "pointer" }, // Change cursor to pointer
        })}
      />
    </>
  );
};

export default ProgramListComponent;
