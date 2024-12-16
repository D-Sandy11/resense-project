import { AntdButton, AntdCol, AntdFlex, AntdRow, AntdTypography } from "@/core/AntdWrappers";

import { DiffOutlined, DownloadOutlined } from "@/core/AntdIconsWrappers";

import translator from "@/i18n/translator";
import { CustomTable } from "@/shared/CustomTable";
import { tableColumns, technicalSkillsColumns } from "../utils";

import CustomModal from "@/shared/CustomModal";
import BulkCreateUploadAndInstructionsModal from "@/features/Employees/EmployeesSettings/Masters/Salutations/component/BulkCreateUploadAndInstructionsModal";
import BulkCreatePreviewAndImportDataModal from "@/features/Employees/EmployeesSettings/Masters/Salutations/component/BulkCreateAndPreview";
import TechnicalSkillActionPopOver from "../Container/TechnicalSkillActionPopover";
import { ITechnicalSkillComponentProps } from "../TechnicalSkill";

const TechnicalSkillComponent = ({
  handleOnDownloadReport,
  toggleBulkCreateModal,
  openTechnicalSkillModal,
  isOpenTechnicalSkillModal,
  handleOnDownload,
  handleFileUpload,
  bulkTechnicalSkillResponse,
  isBulkCreateModalOpen,
  isBulkCreateStep1,
  handleOnImportSubmit,
  handleBulkCreateSelectedStep,
  handleBulkCreateCancel,
  data,
}: ITechnicalSkillComponentProps) => {
  return (
    <AntdFlex vertical gap="middle" className="flex-1 ovf-y p-1">
      <AntdFlex justify="space-between">
        <AntdRow>
          <AntdCol className="mr-1">
            <AntdFlex gap="small" align="center">
              <AntdTypography.Text className="fs-5 fw-bold">
                {translator("employee.technicalSkill.technicalSkill")}
              </AntdTypography.Text>
            </AntdFlex>
          </AntdCol>
        </AntdRow>
        <AntdFlex gap="small" align="center">
          {/* Bulk download button */}
          <AntdButton type="link" icon={<DownloadOutlined />} onClick={handleOnDownloadReport}>
            {translator("employee.technicalSkill.downloadReportButton")}
          </AntdButton>
          {/* Import button */}
          <AntdButton type="link" icon={<DiffOutlined />} onClick={toggleBulkCreateModal}>
            {translator("employee.technicalSkill.importButton")}
          </AntdButton>
          {/* Create button */}
          <AntdButton type="primary" onClick={() => openTechnicalSkillModal(true)}>
            {translator("employee.technicalSkill.createButton")}
          </AntdButton>
        </AntdFlex>
      </AntdFlex>
      <AntdFlex justify="space-between" className="flex-1 ovf-y">
        {/* Skills Table */}
        <CustomTable isPagination={false} dataSource={data} columns={technicalSkillsColumns()} />
      </AntdFlex>
      {/* Create Modal */}
      {isOpenTechnicalSkillModal && (
        <TechnicalSkillActionPopOver
          isCreateTechnicalSkill={isOpenTechnicalSkillModal}
          openTechnicalSkillModal={openTechnicalSkillModal}
        />
      )}
      {isBulkCreateModalOpen && (
        <CustomModal
          className="full-screen-modal"
          title={translator("employee.technicalSkill.createBulkTechnicalSkillsTitle")}
          isOpen={isBulkCreateModalOpen}
          footer={null}
          closable={true}
          primaryButtonText={translator("employee.technicalSkill.importButton")}
          cancelText={translator("employee.technicalSkill.cancelButton")}
          handlePrimaryButtonClick={handleOnImportSubmit}
          isPrimaryButtonDisabled={!bulkTechnicalSkillResponse?.can_import}
          handleOnCancel={handleBulkCreateCancel}
        >
          {isBulkCreateStep1 ? (
            <BulkCreateUploadAndInstructionsModal
              handleOnDownload={handleOnDownload}
              handleFileUpload={handleFileUpload}
            />
          ) : (
            <BulkCreatePreviewAndImportDataModal
              tableColumns={tableColumns}
              handleFileUpload={handleFileUpload}
              bulkEmployeeResponse={bulkTechnicalSkillResponse}
              handleBulkCreateSelectedStep={handleBulkCreateSelectedStep}
            />
          )}
        </CustomModal>
      )}
    </AntdFlex>
  );
};

export default TechnicalSkillComponent;
