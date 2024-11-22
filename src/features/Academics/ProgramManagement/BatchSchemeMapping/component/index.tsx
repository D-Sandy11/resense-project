import React from "react";
import {
  IBatchSchemeMappingComponent,
  IValueLabel,
} from "@/features/Academics/ProgramManagement/BatchSchemeMapping/BatchSchemeMapping";
import {
  AntdCard,
  AntdCol,
  AntdFlex,
  AntdRow,
  AntdSelect,
  AntdTooltip,
  AntdTypography,
  Breadcrumb,
} from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import { themeConfig } from "@/ThemeConfig";
import { InfoCircleOutlined } from "@/core/AntdIconsWrappers";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import { CustomTable } from "@/shared/CustomTable";
import { batchSchemeMappingColumns } from "@/features/Academics/ProgramManagement/BatchSchemeMapping/utils";
import CustomDropdown from "@/shared/NewCustomDropDown";

const BatchSchemeMappingComponent: React.FC<IBatchSchemeMappingComponent> = ({
  eduLevels,
  selectedEduLevel,
  handleEduLevelChange,
  isUniversity,
  programListDropdownData,
  batchSchemeMappingData,
  handleProgramChange,
  selectedProgram,
}) => {
  return (
    <AntdFlex vertical className="flex-1 ovf-y">
      {/* Select Edu level section */}
      <AntdFlex>
        <AntdFlex className="flex-1 ovf-y " justify="flex-end" style={{ backgroundColor: "#F2F9FF" }}>
          <AntdSelect
            placeholder={translator("evaluationTools.selectEduLevel")}
            className="my-0.5 mx-1"
            style={{
              width: "14vw",
              height: "24px",
            }}
            options={eduLevels}
            value={selectedEduLevel}
            onChange={(value, label) => handleEduLevelChange(value, label as IValueLabel)}
          />
        </AntdFlex>
      </AntdFlex>

      {/* Title Section */}
      <AntdFlex className="px-1 pt-0.5">
        <AntdFlex justify="space-between" align="middle" style={{ width: "100%" }}>
          {/* Title and Breadcrumb */}
          <AntdFlex gap={4}>
            <AntdTypography.Title level={5} className="fw-bold">
              {translator("programManagement.childTitle3")}
            </AntdTypography.Title>

            {!isUniversity && (
              <AntdTooltip
                className="ml-0.25"
                placement="right"
                title={translator("programManagement.batch-scheme-mapping.applicableTo")}
              >
                <InfoCircleOutlined style={{ color: themeConfig.token.secondaryGrey }} />
              </AntdTooltip>
            )}
            <Breadcrumb
              className="ml-0.5 pt-0.25"
              style={{ fontSize: "12px" }}
              items={[
                {
                  title: translator("evaluationTools.parent"),
                },
                {
                  title: <span style={{ color: "blue" }}>{translator("programManagement.childTitle3")}</span>,
                },
              ]}
            />
          </AntdFlex>
        </AntdFlex>
      </AntdFlex>

      <AntdFlex vertical className="rs-card bg-light flex-1 ovf-y px-1 pt-1 m-1">
        <AntdFlex className="wp-100">
          <AntdFlex className="flex-1 px-1 pt-1">
            {programListDropdownData.length > 0 && (
              <AntdCard className="rs-ord-add-card ant-card-body p-0.5" style={{ width: "100%" }}>
                <AntdRow>
                  <AntdCol span={6}>
                    <CustomDropdown
                      column={"program"}
                      mandatory
                      options={programListDropdownData}
                      title={<CustomAsteriskMark value={translator("questionBank.program")} />}
                      defaultValue={selectedProgram ? selectedProgram : programListDropdownData[0]?.value}
                      onChange={handleProgramChange}
                    />
                  </AntdCol>
                </AntdRow>
              </AntdCard>
            )}
          </AntdFlex>
        </AntdFlex>

        {programListDropdownData.length > 0 ? (
          <AntdFlex className="flex-1 ovf-y m-1">
            <CustomTable
              scroll={batchSchemeMappingData && batchSchemeMappingData.length ? { x: true, y: "true" } : { x: true }}
              dataSource={batchSchemeMappingData}
              columns={batchSchemeMappingColumns()}
              className="rs-org-scroll-table"
            />
          </AntdFlex>
        ) : (
          <AntdFlex vertical justify="center" align="center">
            No programs created yet
          </AntdFlex>
        )}
      </AntdFlex>
    </AntdFlex>
  );
};

export default BatchSchemeMappingComponent;
