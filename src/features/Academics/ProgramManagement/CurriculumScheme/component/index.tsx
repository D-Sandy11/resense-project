import React from "react";

import { AntdButton, AntdCard, AntdFlex, AntdSelect, AntdTypography, Breadcrumb } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";

import { ICurriculumSchemeComponent } from "@/features/Academics/ProgramManagement/CurriculumScheme/CurriculumScheme";
import CustomTabs from "@/shared/CustomTab";
import NewCustomModal from "@/shared/NewCustomModal";
import CustomListWithSearch from "@/features/Academics/ProgramManagement/CurriculumScheme/component/CustomListWithSearch";
import SchemeInfoBody from "@/features/Academics/ProgramManagement/CurriculumScheme/component/SchemeInfoBody";
import CurriculumSchemeModalBody from "@/features/Academics/ProgramManagement/CurriculumScheme/component/CurriculumSchemeModalBody";
import CurriculumSchemeActionPopoverContainer from "@/features/Academics/ProgramManagement/CurriculumScheme/container/CurriculumSchemeActionPopoverContainer";
import HonorsContainer from "@/features/Academics/ProgramManagement/CurriculumScheme/container/Honors";

import { getCurriculumSchemesActionList } from "@/features/Academics/ProgramManagement/CurriculumScheme/utils";
import { IValueLabel } from "@/features/Academics/EvaluationTools/Tools/Tools";
import { UNIVERSITY } from "@/features/Settings/constants";
import { CREATE_CURRICULUM_SCHEME } from "@/features/Academics/ProgramManagement/CurriculumScheme/constants";
import BOSMinorsContainer from "../container/BOSMinors";

const formName1 = CREATE_CURRICULUM_SCHEME;

const CurriculumSchemeComponent: React.FC<ICurriculumSchemeComponent> = ({
  eduLevels,
  form,
  selectedEduLevel,
  selectedEduLevelLabel,
  handleEduLevelChange,
  handleSchemeInfoClick,
  selectedScheme,
  toggleModalOpen,
  modalPrograms,
  handleAddModalProgram,
  handleProgramChange,
  handleRemoveProgram,
  handleFormSubmit,
  curriculumSchemeOptions,
  dropDownProgramData,
  orgType,
  isModalOpen,
  handleOnCancel,
  curriculumSchemeData,
  selectedSchemeInfoFromList,
}) => {
  const { honor_visible, bos_visible, minor_visible } = selectedScheme || {};

  const items = [
    {
      key: "scheme-info",
      label: translator("programManagement.curriculum-scheme.scheme-info"),
      children: <SchemeInfoBody curriculumSchemeData={curriculumSchemeData} />,
    },
    ...(honor_visible
      ? [
          {
            key: "honors",
            label: translator("programManagement.curriculum-scheme.honors"),
            children: (
              <HonorsContainer
                selectedSchemeInfoFromList={selectedSchemeInfoFromList}
                curriculumSchemeData={curriculumSchemeData}
              />
            ),
          },
        ]
      : []),
    ...(bos_visible
      ? [
          {
            key: "bos-minors",
            label: translator("programManagement.curriculum-scheme.bos-minors"),
            children: <BOSMinorsContainer />,
            isUniversityOnly: true,
          },
        ]
      : []),
    ...(minor_visible
      ? [
          {
            key: "minors",
            label: translator("programManagement.curriculum-scheme.minors"),
            children: <>Minors content goes here</>,
          },
        ]
      : []),
  ];

  const filteredItems = items.filter((item) => (orgType === UNIVERSITY ? true : !item.isUniversityOnly));
  const filteredActionItems = getCurriculumSchemesActionList(curriculumSchemeData?.is_deleteable ?? false);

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
              {translator("programManagement.childTitle1")}
            </AntdTypography.Title>

            <Breadcrumb
              className="ml-0.5 pt-0.5"
              style={{ fontSize: "12px" }}
              items={[
                {
                  title: translator("evaluationTools.parent"),
                },
                {
                  title: <span style={{ color: "blue" }}>{translator("programManagement.childTitle1")}</span>,
                },
              ]}
            />
          </AntdFlex>

          {/* Right-aligned buttons */}
          <AntdFlex style={{ marginLeft: "auto" }} gap={8}>
            {/* Align buttons to the right */}
            <AntdButton>{translator("programManagement.curriculum-scheme.cloneScheme")}</AntdButton>
            <AntdButton type="primary" onClick={toggleModalOpen}>
              {translator("programManagement.curriculum-scheme.newScheme")}
            </AntdButton>
          </AntdFlex>
        </AntdFlex>
      </AntdFlex>

      {/* Searchable List with SchemeInfo, Honors, Minors  */}
      <AntdFlex className="flex-1 ovf-y flex-column">
        <AntdFlex className="flex-1 ovf-y ml-1 mt-1" gap={12}>
          <AntdFlex vertical={true} className="ovf-y">
            <CustomListWithSearch
              year={curriculumSchemeOptions}
              title={translator("programManagement.childTitle1")}
              onYearClick={handleSchemeInfoClick}
            />
          </AntdFlex>

          {/* Tabs start from here */}
          <AntdFlex vertical gap="middle" className="flex-1 ovf-y mr-1">
            <AntdCard className="flex-1 ovf-y">
              <AntdFlex justify="space-between">
                <AntdTypography.Title level={5}>{curriculumSchemeData?.name}</AntdTypography.Title>

                <AntdFlex>
                  {/* Edit button */}
                  <CurriculumSchemeActionPopoverContainer
                    item={curriculumSchemeData}
                    actionList={filteredActionItems}
                    handleSchemeInfoClick={handleSchemeInfoClick}
                    dropDownProgramData={dropDownProgramData}
                  />
                </AntdFlex>
              </AntdFlex>

              {/* Active - Inactive Tabs */}
              <AntdFlex vertical className="flex-1 ovf-y my-0.5 mt-0.5">
                <CustomTabs className="" items={filteredItems} />
              </AntdFlex>
            </AntdCard>
          </AntdFlex>
        </AntdFlex>
      </AntdFlex>

      {isModalOpen && (
        <NewCustomModal
          form={form}
          formName={formName1}
          title={translator("programManagement.curriculum-scheme.newCurrScheme")}
          isOpen={isModalOpen}
          closable={false}
          footer={null}
          primaryButtonText={translator("courseMaster.createButton")}
          cancelText={translator("courseMaster.cancelButton")}
          handleOnCancel={handleOnCancel}
          className="rs-org-modal rs-org-modal-md scrollable-modal"
          centered={true}
        >
          <CurriculumSchemeModalBody
            form={form}
            formName={formName1}
            selectedEduLevelValue={selectedEduLevel || ""}
            selectedEduLevelLabel={selectedEduLevelLabel || ""}
            modalPrograms={modalPrograms}
            handleRemoveProgram={handleRemoveProgram}
            handleEduLevelChange={handleEduLevelChange}
            eduLevels={eduLevels}
            handleAddModalProgram={handleAddModalProgram}
            handleProgramChange={handleProgramChange}
            dropDownProgramData={dropDownProgramData}
            handleFormSubmit={handleFormSubmit}
            orgType={orgType}
          />
        </NewCustomModal>
      )}
    </AntdFlex>
  );
};

export default CurriculumSchemeComponent;
