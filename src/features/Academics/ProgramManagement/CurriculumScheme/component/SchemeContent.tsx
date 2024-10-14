import { AntdCard, AntdFlex, AntdTypography } from "@/core/AntdWrappers";
import React from "react";
import CustomListWithSearch from "./CustomListWithSearch";
import translator from "@/i18n/translator";
import CustomTabs from "@/shared/CustomTab";

import CurriculumSchemeActionPopoverContainer from "../container/CurriculumSchemeActionPopoverContainer";
import { ISchemeContent } from "../CurriculumScheme";

const SchemeContent: React.FC<ISchemeContent> = ({
  items,
  curriculumSchemeOptions,
  handleSchemeInfoClick,
  curriculumSchemeData,
  filteredActionItems,
  dropDownProgramData,
  isBosScheme,
}) => {
  return (
    <AntdFlex className="flex-1 ovf-y ml-1 mt-1" gap={12}>
      <AntdFlex vertical={true} className="ovf-y">
        <CustomListWithSearch
          year={curriculumSchemeOptions}
          title={translator("programManagement.childTitle1")}
          onYearClick={handleSchemeInfoClick}
        />
      </AntdFlex>

      <AntdFlex
        vertical
        gap="middle"
        className="flex-1 ovf-y mr-1"
        // key={`scheme-content-${selectedSchemeInfoFromList}`}
      >
        <AntdCard className="flex-1 ovf-y" key={`${curriculumSchemeData?.name}`}>
          <AntdFlex justify="space-between">
            <AntdTypography.Title level={5}>{curriculumSchemeData?.name}</AntdTypography.Title>
            <AntdFlex>
              <CurriculumSchemeActionPopoverContainer
                item={curriculumSchemeData}
                actionList={filteredActionItems}
                handleSchemeInfoClick={handleSchemeInfoClick}
                dropDownProgramData={dropDownProgramData}
                isBosScheme={isBosScheme}
              />
            </AntdFlex>
          </AntdFlex>

          <AntdFlex vertical className="flex-1 ovf-y my-0.5 mt-0.5">
            <CustomTabs items={items} />
          </AntdFlex>
        </AntdCard>
      </AntdFlex>
    </AntdFlex>
  );
};

export default SchemeContent;
