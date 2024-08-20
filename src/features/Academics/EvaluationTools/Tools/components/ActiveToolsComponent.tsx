import React from "react";
import { IActiveToolsComponent } from "../Tools";
import { AntdButton, AntdCol, AntdFlex, AntdRow, AntdInput, AntdTypography } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import { CustomTable } from "@/shared/CustomTable";
import { toolsColumns } from "../utils";

const { Search } = AntdInput;

const ActiveToolsComponent: React.FC<IActiveToolsComponent> = ({ data, isLoading }) => {
  return (
    <AntdFlex vertical>
      {/* Title Section */}
      <AntdFlex justify="space-between" align="center" style={{ padding: "20px 20px" }} className="mb-0.25">
        <AntdTypography.Title level={5} className="fw-bold">
          {translator("evaluationTools.active")}
        </AntdTypography.Title>

        <AntdFlex>
          <AntdButton type="default">{translator("evaluationTools.import")}</AntdButton>
          <AntdButton style={{ marginLeft: "10px" }} type="primary">
            {translator("evaluationTools.newTool")}
          </AntdButton>
        </AntdFlex>
      </AntdFlex>

      {/* Search Section */}
      <AntdRow gutter={50}>
        <AntdCol span={7} className="px-3" style={{ paddingLeft: "40px" }}>
          <Search
            className="rs-search-box rs-search-box-clear"
            placeholder={translator("evaluationTools.searchPlaceholder")}
            allowClear
          />
        </AntdCol>
      </AntdRow>

      {/* Table Section */}
      <AntdFlex className="flex-1 ovf-y">
        <CustomTable
          scroll={{ x: true, y: "true" }}
          dataSource={data || []}
          columns={toolsColumns()}
          isLoading={isLoading}
          isPagination={false}
          className="rs-org-scroll-table"
        />
      </AntdFlex>
    </AntdFlex>
  );
};

export default ActiveToolsComponent;
