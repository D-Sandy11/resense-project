import React, { useMemo } from "react";

import { AntdButton, AntdFlex, AntdSelect, AntdTypography, Breadcrumb } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";

import { ICurriculumSchemeComponent } from "@/features/Academics/ProgramManagement/CurriculumScheme/CurriculumScheme";
import CustomTabs from "@/shared/CustomTab";
import NewCustomModal from "@/shared/NewCustomModal";
import SchemeInfoBody from "@/features/Academics/ProgramManagement/CurriculumScheme/component/SchemeInfoBody";
import CurriculumSchemeModalBody from "@/features/Academics/ProgramManagement/CurriculumScheme/component/CurriculumSchemeModalBody";
import HonorsContainer from "@/features/Academics/ProgramManagement/CurriculumScheme/Honors/container/Honors";

import { getCurriculumSchemesActionList } from "@/features/Academics/ProgramManagement/CurriculumScheme/utils";
import { IValueLabel } from "@/features/Academics/EvaluationTools/Tools/Tools";
import {
  CLONE_CURRICULUM_SCHEME,
  CREATE_CURRICULUM_SCHEME,
} from "@/features/Academics/ProgramManagement/CurriculumScheme/constants";
import BOSMinorsContainer from "../BOSMinor/container/BOSMinors";
import MinorsContainer from "../Minors/container/Minors";
import { UNIVERSITY } from "@/features/Settings/constants";
import SchemeContent from "./SchemeContent";
import { ACADEMICS_ROUTES } from "@/utils/constants/routeConstants";
import CloneSchemeModalBody from "./CloneSchemeModalBody";

const formName1 = CREATE_CURRICULUM_SCHEME;
const cloneForm = CLONE_CURRICULUM_SCHEME;
const { BOS_UNIVERSITY, NON_BOS } = ACADEMICS_ROUTES;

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
  toggleModalOpenClone,
  clone_form,
  isModalOpenClone,
  handleOnCancelClone,
  // transformedProgramsForCloneScheme,
  selectedSchemePrograms,
  handleSchemeSelection,
  // handleSchemeChange,
  // setSelectedSchemeInfoFromList,
  handleOnCloneSubmit,
  isBosScheme,
  programListData,

  handleCloneProgramChange,
  handleRemoveCloneProgram,
  handleAddCloneModalProgram,
  cloneProgramListDataToSend,
}) => {
  const { honor_visible, bos_visible, minor_visible } = selectedScheme || {};
  const isUniversity = orgType === UNIVERSITY;

  console.log("edulevels", eduLevels);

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
            children: <BOSMinorsContainer curriculumSchemeData={curriculumSchemeData} />,
            isUniversityOnly: true,
          },
        ]
      : []),
    ...(minor_visible
      ? [
          {
            key: "minors",
            label: translator("programManagement.curriculum-scheme.minors"),
            children: <MinorsContainer curriculumSchemeData={curriculumSchemeData} isBosScheme={isBosScheme} />,
          },
        ]
      : []),
  ];

  const filteredActionItems = useMemo(
    () => getCurriculumSchemesActionList(curriculumSchemeData?.is_deleteable ?? false),
    [curriculumSchemeData?.is_deleteable],
  );

  const levelOneTabs = useMemo(
    () => [
      {
        key: BOS_UNIVERSITY,
        label: translator("programManagement.curriculum-scheme.ubs"),
        children: (
          <SchemeContent
            items={items}
            curriculumSchemeOptions={curriculumSchemeOptions}
            handleSchemeInfoClick={handleSchemeInfoClick}
            curriculumSchemeData={curriculumSchemeData}
            filteredActionItems={filteredActionItems}
            dropDownProgramData={dropDownProgramData}
            isBosScheme={isBosScheme}
          />
        ),
      },
      {
        key: NON_BOS,
        label: translator("programManagement.curriculum-scheme.non-bos"),
        children: (
          <SchemeContent
            items={items}
            curriculumSchemeOptions={curriculumSchemeOptions}
            handleSchemeInfoClick={handleSchemeInfoClick}
            curriculumSchemeData={curriculumSchemeData}
            filteredActionItems={filteredActionItems}
            dropDownProgramData={dropDownProgramData}
            isBosScheme={isBosScheme}
          />
        ),
      },
    ],
    [
      curriculumSchemeData,
      selectedSchemeInfoFromList,
      orgType,
      curriculumSchemeOptions,
      dropDownProgramData,
      filteredActionItems,
    ], // Ensure the dependencies are minimal and accurate.
  );

  return (
    <AntdFlex vertical className="flex-1 ovf-y">
      {/* Select Edu level section */}
      <AntdFlex>
        <AntdFlex
          className="flex-1 ovf-y "
          justify="flex-end"
          style={{ backgroundColor: "#F2F9FF" }}
          // key={`${selectedSchemeInfoFromList}_${selectedEduLevel}`}
        >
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
            <AntdButton
              onClick={toggleModalOpenClone}
              disabled={eduLevels.length === 0 || curriculumSchemeOptions.length === 0}
            >
              {translator("programManagement.curriculum-scheme.cloneScheme")}
            </AntdButton>
            <AntdButton type="primary" onClick={toggleModalOpen} disabled={eduLevels.length === 0}>
              {translator("programManagement.curriculum-scheme.newScheme")}
            </AntdButton>
          </AntdFlex>
        </AntdFlex>
      </AntdFlex>

      {/* If organisation is university, tabs would appear */}
      {/* Searchable List with SchemeInfo, Honors, Minors  */}
      {isUniversity ? (
        <AntdFlex vertical className="mx-1 mt-0.5 flex-1 ovf-y">
          <CustomTabs className="rs-tab-level1 rs-tab-level-with-top-body-margin" items={levelOneTabs} tabLevel={2} />
        </AntdFlex>
      ) : (
        <SchemeContent
          items={items}
          curriculumSchemeOptions={curriculumSchemeOptions}
          handleSchemeInfoClick={handleSchemeInfoClick}
          curriculumSchemeData={curriculumSchemeData}
          filteredActionItems={filteredActionItems}
          dropDownProgramData={dropDownProgramData}
          isBosScheme={isBosScheme}
        />
      )}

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
            programListData={programListData}
            isBosScheme={isBosScheme}
          />
        </NewCustomModal>
      )}

      {isModalOpenClone && (
        <NewCustomModal
          form={clone_form}
          formName={cloneForm}
          title={translator("programManagement.curriculum-scheme.cloneScheme")}
          isOpen={isModalOpenClone}
          closable={false}
          primaryButtonText={translator("courseMaster.createButton")}
          cancelText={translator("courseMaster.cancelButton")}
          // className="rs-org-modal rs-org-modal-md scrollable-modal"
          className="full-screen-modal"
          handleOnCancel={handleOnCancelClone}
        >
          <CloneSchemeModalBody
            isUniversity={isUniversity}
            // modalPrograms={transformedProgramsForCloneScheme}
            handleRemoveProgram={handleRemoveCloneProgram}
            handleEduLevelChange={handleEduLevelChange}
            eduLevels={eduLevels}
            form={clone_form}
            formName={cloneForm}
            handleAddModalProgram={handleAddCloneModalProgram}
            handleProgramChange={handleCloneProgramChange}
            dropDownProgramData={dropDownProgramData}
            selectedEduLevel={selectedEduLevel}
            selectedEduLevelLabel={selectedEduLevelLabel}
            curriculumSchemeOptions={curriculumSchemeOptions}
            selectedSchemeInfoFromList={selectedSchemeInfoFromList}
            // selectedSchemePrograms={selectedSchemePrograms}
            modalPrograms={selectedSchemePrograms}
            handleSchemeSelection={handleSchemeSelection}
            programListData={cloneProgramListDataToSend}
            // handleSchemeChange={handleSchemeChange}
            // setSelectedSchemeInfoFromList={setSelectedSchemeInfoFromList}
            handleFormSubmit={handleOnCloneSubmit}
            handleSchemeInfoClick={handleSchemeInfoClick}
            // handleCloneProgramChange={handleCloneProgramChange}
            // handleRemoveCloneProgram={handleRemoveCloneProgram}
            // handleAddCloneModalProgram={handleAddCloneModalProgram}
          />
        </NewCustomModal>
      )}
    </AntdFlex>
  );
};

export default CurriculumSchemeComponent;
