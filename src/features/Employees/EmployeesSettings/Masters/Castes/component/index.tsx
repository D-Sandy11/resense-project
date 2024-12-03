import React from "react";

import { ICastesComponent } from "@/features/Employees/EmployeesSettings/Masters/Castes/Castes";
import CastesModalBody from "@/features/Employees/EmployeesSettings/Masters/Castes/component/CastesModalBody";
import BulkCreateUploadAndInstructionsModal from "@/features/Employees/EmployeesSettings/Masters/Salutations/component/BulkCreateUploadAndInstructionsModal";
import BulkCreatePreviewAndImportDataModal from "@/features/Employees/EmployeesSettings/Masters/Salutations/component/BulkCreateAndPreview";

import { AntdButton, AntdCol, AntdFlex, AntdInput, AntdRow, AntdTypography } from "@/core/AntdWrappers";
import { DiffOutlined, DownloadOutlined, SearchOutlined } from "@/core/AntdIconsWrappers";
import { CustomTable } from "@/shared/CustomTable";
import NewCustomModal from "@/shared/NewCustomModal";
import CustomModal from "@/shared/CustomModal";
import translator from "@/i18n/translator";
import { themeConfig } from "@/ThemeConfig";

import { castesColumns, casteTableColumns } from "@/features/Employees/EmployeesSettings/Masters/Castes/utils";

import { CREATE_CASTES } from "@/features/Employees/EmployeesSettings/Masters/Castes/constants";
const { Text } = AntdTypography;
const formName = CREATE_CASTES;

const CastesComponent: React.FC<ICastesComponent> = ({
  toggleModalOpen,
  isModalOpen,
  form,
  handleOnCancel,
  handleFormSubmit,
  castesData,
  religionsValueLabelData,
  currentPage,
  length,
  setCurrentPage,
  pageSize,
  setPageSize,
  handleTableChange,
  handleOnSearch,
  handleBulkCreateSelectedStep,
  handleOnDownload,
  handleFileUpload,
  handleBulkCreateCancel,
  bulkCastesResponse,
  toggleBulkCreateModal,
  handleOnImportSubmit,
  isBulkCreateModalOpen,
  isBulkCreateStep1,
  handleOnDownloadReport,
}) => {
  return (
    <AntdFlex vertical gap="middle" className="flex-1 ovf-y p-1">
      <AntdFlex justify="space-between">
        {/* Caste Title */}
        <AntdFlex gap="small" align="center">
          <AntdRow className="mb-0">
            <AntdCol className="mr-1">
              <Text className="fs-5 fw-bold">{translator("employeeMasters.castes.title")}</Text>
            </AntdCol>

            <AntdCol>
              {/* Search Bar */}
              <AntdInput
                className="rs-search-box fs-2 rs-search-box-clear wp-100"
                placeholder={translator("employeeMasters.castes.searchPlaceholder")}
                prefix={<SearchOutlined style={{ color: themeConfig.token.secondaryGrey }} />}
                onChange={(e) => handleOnSearch && handleOnSearch(e.target.value)}
                allowClear
              />
            </AntdCol>
          </AntdRow>
        </AntdFlex>

        <AntdFlex gap="small" align="center">
          {/* Download Report button */}
          <AntdButton type="link" icon={<DownloadOutlined />} onClick={handleOnDownloadReport}>
            {translator("timetable.button.downloadReport")}
          </AntdButton>

          {/* Import button */}
          <AntdButton type="link" icon={<DiffOutlined />} onClick={toggleBulkCreateModal}>
            {translator("employeeMasters.castes.import")}
          </AntdButton>

          {/* Add Caste */}
          <AntdButton onClick={toggleModalOpen} type="primary">
            {translator("employeeMasters.castes.addNewCaste")}
          </AntdButton>
        </AntdFlex>
      </AntdFlex>

      <AntdFlex justify="space-between" className="flex-1 ovf-y">
        <CustomTable
          dataSource={castesData || []}
          columns={castesColumns(religionsValueLabelData || [])}
          isPagination={{
            showQuickJumper: true,
            showSizeChanger: true,
            current: currentPage,
            pageSize: pageSize,
            total: length,
            onChange: (page, pageSize) => {
              setCurrentPage(page);
              setPageSize(pageSize);
            },
          }}
          onChange={(pagination: { current?: number; pageSize?: number }, filters: Record<string, string[]>) => {
            handleTableChange(pagination, filters);
          }}
          className="rs-org-scroll-table"
        />
      </AntdFlex>

      {isModalOpen && (
        <NewCustomModal
          form={form}
          formName={formName}
          isOpen={isModalOpen}
          closable={false}
          footer={null}
          title={translator("employeeMasters.castes.create")}
          primaryButtonText={translator("courseMaster.createButton")}
          cancelText={translator("courseMaster.cancelButton")}
          handleOnCancel={handleOnCancel}
          className="rs-org-modal rs-org-modal-md scrollable-modal"
          centered={true}
        >
          <CastesModalBody
            form={form}
            formName={formName}
            title={translator("employeeMasters.castes.create")}
            handleFormSubmit={handleFormSubmit}
            religionsValueLabelData={religionsValueLabelData || []}
          />
        </NewCustomModal>
      )}

      {isBulkCreateModalOpen && (
        <CustomModal
          className="full-screen-modal"
          title={translator("employeeMasters.castes.createBulkCastes")}
          isOpen={isBulkCreateModalOpen}
          footer={null}
          closable={true}
          primaryButtonText={translator("employee.employeeRecord.modal.importButton")}
          cancelText={translator("employee.employeeRecord.modal.cancelButton")}
          handlePrimaryButtonClick={handleOnImportSubmit}
          isPrimaryButtonDisabled={!bulkCastesResponse?.can_import}
          handleOnCancel={handleBulkCreateCancel}
        >
          {isBulkCreateStep1 ? (
            <BulkCreateUploadAndInstructionsModal
              handleOnDownload={handleOnDownload}
              handleFileUpload={handleFileUpload}
            />
          ) : (
            <BulkCreatePreviewAndImportDataModal
              tableColumns={casteTableColumns}
              handleFileUpload={handleFileUpload}
              bulkEmployeeResponse={bulkCastesResponse}
              handleBulkCreateSelectedStep={handleBulkCreateSelectedStep}
              employeesFormFields={undefined}
            />
          )}
        </CustomModal>
      )}
    </AntdFlex>
  );
};

export default CastesComponent;
