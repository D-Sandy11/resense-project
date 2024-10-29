import { AntdCard, AntdFlex, AntdTypography } from "@/core/AntdWrappers";
import React from "react";
import CustomListWithSearch from "@/features/Academics/ProgramManagement/CurriculumScheme/component/CustomListWithSearch";
import translator from "@/i18n/translator";
import CustomTabs from "@/shared/CustomTab";

import CurriculumSchemeActionPopoverContainer from "@/features/Academics/ProgramManagement/CurriculumScheme/container/CurriculumSchemeActionPopoverContainer";
import { ISchemeContent } from "@/features/Academics/ProgramManagement/CurriculumScheme/CurriculumScheme";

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
      {curriculumSchemeOptions.length === 0 ? (
        // Show message if no curriculum schemes exist
        <AntdFlex justify="center" align="middle" className="flex-1">
          <AntdTypography.Text>{translator("programManagement.noCurriculumSchemesCreatedYet")}</AntdTypography.Text>
        </AntdFlex>
      ) : (
        <>
          {/* Render CustomListWithSearch when curriculumSchemeOptions length is > 0 */}
          <AntdFlex vertical={true} className="ovf-y">
            <CustomListWithSearch
              year={curriculumSchemeOptions}
              title={translator("programManagement.childTitle1")}
              onYearClick={handleSchemeInfoClick}
              defaultSelectedYear={curriculumSchemeOptions?.[0]?.value}
            />
          </AntdFlex>

          <AntdFlex vertical gap="middle" className="flex-1 ovf-y mr-1">
            <AntdCard className="flex-1 ovf-auto" key={`${curriculumSchemeData?.name}`}>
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
        </>
      )}
    </AntdFlex>
  );
};

export default SchemeContent;
