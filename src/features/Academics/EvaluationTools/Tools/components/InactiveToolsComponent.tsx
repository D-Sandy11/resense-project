import React from "react";
import translator from "@/i18n/translator";
import { AntdCol, AntdFlex, AntdRow, AntdTypography, AntdInput, AntdButton } from "@/core/AntdWrappers";
import { IInactiveToolsComponent } from "../Tools";
import { toolsColumns } from "../utils";
import { CustomTable } from "@/shared/CustomTable";
// import CustomColumnSelector from "@/shared/CustomColumnSelector";

const { Search } = AntdInput;

const InactiveToolsComponent: React.FC<IInactiveToolsComponent> = ({ data }) => {
  console.log("Is data coming", data);
  return (
    <AntdFlex vertical>
      {/* Title Section */}
      <AntdFlex justify="space-between" align="center" style={{ padding: "20px 20px" }} className="mb-0.25">
        <AntdTypography.Title level={5} className="fw-bold">
          {translator("evaluationTools.inactive")}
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
          isPagination={false}
          className="wp100"
        />
      </AntdFlex>
    </AntdFlex>
  );
};

export default InactiveToolsComponent;
