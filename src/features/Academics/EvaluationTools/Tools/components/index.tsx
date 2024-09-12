import React from "react";

import ActiveToolsContainer from "@/features/Academics/EvaluationTools/Tools/containers/ActiveToolsContainer";

import { AntdFlex, AntdTypography, AntdSelect, Breadcrumb } from "@/core/AntdWrappers";
import CustomTabs from "@/shared/CustomTab";
import translator from "@/i18n/translator";

import { IToolsComponent, IValueLabel } from "@/features/Academics/EvaluationTools/Tools/Tools";

const ToolsComponent: React.FC<IToolsComponent> = ({
  inactiveData,
  activeData,
  eduLevels,
  selectedEduLevel,
  selectedEduLevelLabel,
  chooseMethodValues,
  handleEduLevelChange,
  handleFormSubmit,
  toggleModalOpen,
  handleOnCancel,
  isModalOpen,
  form,
  lengthOfActiveToolsList,
  lengthOfInActiveToolsList,
  activeToolsIsLoading,
  inactiveToolsIsLoading,
  transformToolData,
}) => {
  const items = [
    {
      key: "active",
      label: translator("evaluationTools.active"),
      children: (
        <ActiveToolsContainer
          data={activeData}
          title={translator("evaluationTools.active")}
          chooseMethodValues={chooseMethodValues}
          handleFormSubmit={handleFormSubmit}
          toggleModalOpen={toggleModalOpen}
          isModalOpen={isModalOpen}
          handleOnCancel={handleOnCancel}
          handleEduLevelChange={handleEduLevelChange}
          selectedEduLevel={selectedEduLevel}
          selectedEduLevelLabel={selectedEduLevelLabel}
          length={lengthOfInActiveToolsList}
          form={form}
          isLoading={activeToolsIsLoading}
          transformToolData={transformToolData}
        />
      ),
    },
    {
      key: "inactive",
      label: translator("evaluationTools.inactive"),
      children: (
        <ActiveToolsContainer
          data={inactiveData}
          title={translator("evaluationTools.inactive")}
          chooseMethodValues={chooseMethodValues}
          handleFormSubmit={handleFormSubmit}
          toggleModalOpen={toggleModalOpen}
          isModalOpen={isModalOpen}
          handleOnCancel={handleOnCancel}
          handleEduLevelChange={handleEduLevelChange}
          selectedEduLevel={selectedEduLevel}
          selectedEduLevelLabel={selectedEduLevelLabel}
          length={lengthOfActiveToolsList}
          form={form}
          isLoading={inactiveToolsIsLoading}
          transformToolData={transformToolData}
        />
      ),
    },
  ];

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
        <AntdFlex gap={4}>
          <AntdTypography.Title level={5} className="fw-bold">
            {translator("evaluationTools.childTitle1")}
          </AntdTypography.Title>

          <Breadcrumb
            className="ml-0.5  pt-0.5"
            style={{ fontSize: "12px" }} // Reduce font size
            items={[
              {
                title: translator("evaluationTools.parent"),
              },
              {
                title: translator("evaluationTools.title"),
              },
              {
                title: <span style={{ color: "blue" }}>{translator("evaluationTools.childTitle1")}</span>,
              },
            ]}
          />
        </AntdFlex>
      </AntdFlex>

      {/* Active - Inactive Tabs */}
      <AntdFlex vertical className="flex-1 ovf-y my-0.5 px-0.375 px-1">
        <CustomTabs className="rs-tab-level1 rs-tab-level-with-top-body-margin" items={items} />
      </AntdFlex>
    </AntdFlex>
  );
};

export default ToolsComponent;
