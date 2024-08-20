import React from "react";

import { AntdFlex, AntdTypography, AntdSelect } from "@/core/AntdWrappers";
import CustomTabs from "@/shared/CustomTab";
import translator from "@/i18n/translator";
import { IToolsComponent } from "../Tools";
import InactiveToolsContainer from "../containers/InactiveToolsContainer";
import ActiveToolsContainer from "../containers/ActiveToolsContainer";

const ToolsComponent: React.FC<IToolsComponent> = () => {
  const items = [
    { key: "active", label: "Active", children: <ActiveToolsContainer /> },
    { key: "inactive", label: "Inactive", children: <InactiveToolsContainer /> },
  ];

  return (
    <AntdFlex vertical className="flex-1 ovf-y">
      {/* Select Edu level section */}
      <AntdFlex>
        <AntdFlex className="flex-1 ovf-y" justify="flex-end" style={{ padding: "6px 20px" }}>
          <AntdSelect placeholder="Select Education Level" />
        </AntdFlex>
      </AntdFlex>

      {/* Title Section */}
      <AntdFlex justify="space-between" align="center" style={{ padding: "6px 20px" }} className="mb-0.25">
        <AntdTypography.Title level={5} className="fw-bold">
          {translator("evaluationTools.childTitle1")}
        </AntdTypography.Title>
      </AntdFlex>

      {/* Active - Inactive Tabs */}
      <AntdFlex vertical className="flex-1 ovf-y">
        <CustomTabs className="rs-tab-level1" items={items} />
      </AntdFlex>
    </AntdFlex>
  );
};

export default ToolsComponent;
