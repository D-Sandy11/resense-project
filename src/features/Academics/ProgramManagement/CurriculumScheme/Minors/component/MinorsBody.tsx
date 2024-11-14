import React from "react";
import { AntdButton, AntdCard, AntdFlex, AntdSelect } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";

import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import { IMinorsBody, IValueLabel } from "@/features/Academics/ProgramManagement/CurriculumScheme/CurriculumScheme";
import { minorsColumns } from "@/features/Academics/ProgramManagement/CurriculumScheme/utils";
import { CustomTable } from "@/shared/CustomTable";
import NewCustomModal from "@/shared/NewCustomModal";
import { CREATE_MINORS_FORM } from "@/features/Academics/ProgramManagement/CurriculumScheme/constants";
import MinorsModalBody from "@/features/Academics/ProgramManagement/CurriculumScheme/Minors/component/MinorsModalBody";

const formName = CREATE_MINORS_FORM;

const MinorsBody: React.FC<IMinorsBody> = ({
  form,
  isUniversity,
  educationUnitList,
  selectedEducationUnitValue,
  handleEducationalUnitDropdownChange,
  isModalOpenMinors,
  toggleModalOpen,
  handleOnCancel,
  curriculumSchemeData,
  offeredByListData,
  useGlobalPrefix,
  handleAddMinor,
  handleRemoveMinor,
  handleFieldChange,
  minorQualificationTitles,
  handleCheckboxChange,
  minorsList,
  bosMinorsList,
  handleOfferedByDropdownChange,
  isBosScheme,
  minorsData,
  handleFormSubmit,
  usePrefixCode,
  setUsePrefixCode,
  selectedDepartmentCode,
  setSelectedDepartmentCode,
  getPrefixCodeValue,
  handleBOSMinorChange,
}) => {
  return (
    <AntdFlex vertical className="flex-1 ovf-auto">
      <AntdFlex className="ml-1 mt-1">{translator("programManagement.minors.title")}</AntdFlex>
      <AntdFlex justify="end" className="mr-1 mb-1">
        <AntdButton onClick={toggleModalOpen}> {translator("programManagement.minors.create")}</AntdButton>
      </AntdFlex>

      {/* Selection card on basis of whether the org is University */}
      {isUniversity && (
        <AntdFlex className="mx-1 mb-1">
          <AntdCard className="wp-100" style={{ flexGrow: 1, flexBasis: "100%" }}>
            <CustomAsteriskMark value={translator("programManagement.minors.eduUnit")} />
            <AntdSelect
              className="my-0.5 mx-1"
              onChange={(value, option) => handleEducationalUnitDropdownChange(value, option as IValueLabel)}
              value={selectedEducationUnitValue}
              options={educationUnitList}
              style={{ width: "20vw" }}
            />
          </AntdCard>
        </AntdFlex>
      )}

      {/* Minors Table section */}
      <AntdFlex vertical className=" mx-1">
        <CustomTable
          scroll={minorsData && minorsData.length ? { x: true, y: "true" } : { x: true }}
          dataSource={minorsData || []}
          columns={minorsColumns(isUniversity, isBosScheme, offeredByListData || [])}
          className="rs-org-scroll-table"
          isPagination={false}
        />
      </AntdFlex>

      {isModalOpenMinors && (
        <NewCustomModal
          form={form}
          formName={formName}
          title={translator("programManagement.minors.createModal")}
          isOpen={isModalOpenMinors}
          closable={false}
          footer={null}
          width={900}
          handleOnCancel={handleOnCancel}
          primaryButtonText={translator("courseMaster.createButton")}
          cancelText={translator("courseMaster.cancelButton")}
          className="full-screen-modal"
          // className="rs-org-modal rs-org-modal-md scrollable-modal"
          centered={true}
        >
          <MinorsModalBody
            form={form}
            formName={formName}
            curriculumSchemeData={curriculumSchemeData}
            isUniversity={isUniversity}
            selectedEducationUnitValue={selectedEducationUnitValue}
            educationUnitList={educationUnitList}
            offeredByListData={offeredByListData}
            handleEducationalUnitDropdownChange={handleEducationalUnitDropdownChange}
            useGlobalPrefix={useGlobalPrefix}
            handleCheckboxChange={handleCheckboxChange}
            handleAddMinor={handleAddMinor}
            handleRemoveMinor={handleRemoveMinor}
            handleFieldChange={handleFieldChange}
            minorsList={minorsList}
            minorQualificationTitles={minorQualificationTitles}
            bosMinorsList={bosMinorsList}
            handleOfferedByDropdownChange={handleOfferedByDropdownChange}
            isBosScheme={isBosScheme}
            handleFormSubmit={handleFormSubmit}
            usePrefixCode={usePrefixCode}
            setUsePrefixCode={setUsePrefixCode}
            selectedDepartmentCode={selectedDepartmentCode}
            setSelectedDepartmentCode={setSelectedDepartmentCode}
            getPrefixCodeValue={getPrefixCodeValue}
            handleBOSMinorChange={handleBOSMinorChange}
          />
        </NewCustomModal>
      )}
    </AntdFlex>
  );
};

export default MinorsBody;
