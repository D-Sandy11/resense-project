import React from "react";

import BOSMinorModalBody from "@/features/Academics/ProgramManagement/CurriculumScheme/BOSMinor/component/BOSMinorModalBody";

import { AntdButton, AntdFlex } from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";
import NewCustomModal from "@/shared/NewCustomModal";
import translator from "@/i18n/translator";

import { bosMinorsColumns } from "@/features/Academics/ProgramManagement/CurriculumScheme/utils";

import { CREATE_BOS_MINORS_FORM } from "@/features/Academics/ProgramManagement/CurriculumScheme/constants";
import { IBOSMinorsBody } from "@/features/Academics/ProgramManagement/CurriculumScheme/CurriculumScheme";

const formName1 = CREATE_BOS_MINORS_FORM;

const BOSMinorsBody: React.FC<IBOSMinorsBody> = ({
  isModalOpenBOSMinors,
  form,
  handleOnCancel,
  toggleModalOpen,
  bosMinorsList,
  handleAddBOSMinor,
  handleRemoveBOSMinor,
  handleFieldChange,
  handleFormSubmit,
  bosMinorsListData,
  curriculumSchemeData,
  minorsQualificationListData,
  bosMinorsTableData,
}) => {
  return (
    <AntdFlex vertical className="flex-1 ovf-y">
      <AntdFlex className="ml-1 mt-1">{translator("programManagement.bos-minors.title")}</AntdFlex>
      {/* Create button */}
      <AntdFlex justify="end" className="mr-1 mb-1">
        <AntdButton onClick={toggleModalOpen}> {translator("programManagement.bos-minors.createBOS")}</AntdButton>
      </AntdFlex>
      {/* Honors Table Section */}
      <AntdFlex vertical className="mx-1">
        <CustomTable
          scroll={{ x: true, y: "true" }}
          dataSource={bosMinorsTableData || []}
          columns={bosMinorsColumns(bosMinorsListData || [])}
          className="rs-org-scroll-table"
        />
      </AntdFlex>

      {isModalOpenBOSMinors && (
        <NewCustomModal
          form={form}
          formName={formName1}
          title={translator("programManagement.bos-minors.createBOSModalTitle")}
          isOpen={isModalOpenBOSMinors}
          closable={false}
          footer={null}
          handleOnCancel={handleOnCancel}
          primaryButtonText={translator("courseMaster.createButton")}
          cancelText={translator("courseMaster.cancelButton")}
          className="rs-org-modal rs-org-modal-md scrollable-modal"
          centered={true}
        >
          <BOSMinorModalBody
            form={form}
            formName={formName1}
            bosMinorsList={bosMinorsList}
            handleAddBOSMinor={handleAddBOSMinor}
            handleRemoveBOSMinor={handleRemoveBOSMinor}
            handleFieldChange={handleFieldChange}
            curriculumSchemeData={curriculumSchemeData}
            bosMinorsListData={bosMinorsListData}
            minorsQualificationListData={minorsQualificationListData}
            handleFormSubmit={handleFormSubmit}
          />
        </NewCustomModal>
      )}
    </AntdFlex>
  );
};

export default BOSMinorsBody;
