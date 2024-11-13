import React from "react";

import { AntdButton, AntdCol, AntdFlex, AntdInput, AntdRow, AntdTypography } from "@/core/AntdWrappers";
import { DiffOutlined, DownloadOutlined, SearchOutlined } from "@/core/AntdIconsWrappers";

import translator from "@/i18n/translator";

import { IMaritalStatusComponent } from "@/features/Employees/EmployeesSettings/Masters/MaritalStatus/MaritalStatus";

import { CustomTable } from "@/shared/CustomTable";
import NewCustomModal from "@/shared/NewCustomModal";
import CustomModal from "@/shared/CustomModal";

import { maritalStatusColumns } from "@/features/Employees/EmployeesSettings/Masters/MaritalStatus/utils";
import { CREATE_MARITAL_STATUS } from "@/features/Employees/EmployeesSettings/Masters/MaritalStatus/constants";
import MaritalStatusModalBody from "@/features/Employees/EmployeesSettings/Masters/MaritalStatus/component/MaritalStatusModalBody";

import BulkCreatePreviewAndImportDataModal from "@/features/Employees/EmployeesSettings/Masters/Salutations/component/BulkCreateAndPreview";
import BulkCreateUploadAndInstructionsModal from "@/features/Employees/EmployeesSettings/Masters/Salutations/component/BulkCreateUploadAndInstructionsModal";
import { tableColumns } from "@/features/Employees/EmployeesSettings/Masters/Salutations/utils";

import { themeConfig } from "@/ThemeConfig";

const { Text } = AntdTypography;
const formName = CREATE_MARITAL_STATUS;

const MaritalStatusComponent: React.FC<IMaritalStatusComponent> = ({
  toggleModalOpen,
  isModalOpen,
  form,
  handleOnCancel,
  handleFormSubmit,
  maritalStatusData,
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
  bulkMaritalStatusResponse,
  toggleBulkCreateModal,
  handleOnImportSubmit,
  isBulkCreateModalOpen,
  isBulkCreateStep1,
  handleOnDownloadReport,
}) => {
  return (
    <AntdFlex vertical gap="middle" className="flex-1 ovf-y p-1">
      <AntdFlex justify="space-between">
        {/* Marital Status Title */}
        <AntdFlex gap={10} align="center">
          <AntdRow className="mb-0">
            <AntdCol className="mr-1">
              <Text className="fs-5 fw-bold">{translator("employeeMasters.maritalStatus.title")}</Text>
            </AntdCol>

            <AntdCol>
              {/* Search Bar */}
              <AntdInput
                className="rs-search-box fs-2 rs-search-box-clear wp-100"
                placeholder={translator("employeeMasters.maritalStatus.searchPlaceholder")}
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
            {translator("employeeMasters.maritalStatus.import")}
          </AntdButton>

          {/* Add New Marital Status */}
          <AntdButton onClick={toggleModalOpen} type="primary">
            {translator("employeeMasters.maritalStatus.addNewMaritalStatus")}
          </AntdButton>
        </AntdFlex>
      </AntdFlex>

      <AntdFlex justify="space-between" className="flex-1 ovf-y">
        <CustomTable
          dataSource={maritalStatusData || []}
          columns={maritalStatusColumns()}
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
          onChange={(pagination: { current?: number; pageSize?: number }) => {
            handleTableChange(pagination);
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
          title={translator("employeeMasters.maritalStatus.create")}
          primaryButtonText={translator("courseMaster.createButton")}
          cancelText={translator("courseMaster.cancelButton")}
          handleOnCancel={handleOnCancel}
          className="rs-org-modal rs-org-modal-md scrollable-modal"
          centered={true}
        >
          <MaritalStatusModalBody
            form={form}
            formName={formName}
            title={translator("employeeMasters.maritalStatus.create")}
            handleFormSubmit={handleFormSubmit}
          />
        </NewCustomModal>
      )}

      {isBulkCreateModalOpen && (
        <CustomModal
          className="full-screen-modal"
          title={translator("employeeMasters.maritalStatus.createBulkMaritalStatus")}
          isOpen={isBulkCreateModalOpen}
          footer={null}
          closable={true}
          primaryButtonText={translator("employee.employeeRecord.modal.importButton")}
          cancelText={translator("employee.employeeRecord.modal.cancelButton")}
          handlePrimaryButtonClick={handleOnImportSubmit}
          isPrimaryButtonDisabled={!bulkMaritalStatusResponse?.can_import}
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
              bulkEmployeeResponse={bulkMaritalStatusResponse}
              handleBulkCreateSelectedStep={handleBulkCreateSelectedStep}
              employeesFormFields={undefined}
            />
          )}
        </CustomModal>
      )}
    </AntdFlex>
  );
};

export default MaritalStatusComponent;
