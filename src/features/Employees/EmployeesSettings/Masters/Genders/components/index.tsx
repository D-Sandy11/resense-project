import React from "react";

import GenderModalBody from "@/features/Employees/EmployeesSettings/Masters/Genders/components/GenderModalBody";

import { AntdButton, AntdCol, AntdFlex, AntdInput, AntdRow, AntdTooltip, AntdTypography } from "@/core/AntdWrappers";
import { DiffOutlined, DownloadOutlined, InfoCircleOutlined, SearchOutlined } from "@/core/AntdIconsWrappers";
import { CustomTable } from "@/shared/CustomTable";

import translator from "@/i18n/translator";
import { genderColumns, tableColumns } from "@/features/Employees/EmployeesSettings/Masters/Genders/utils";

import { themeConfig } from "@/ThemeConfig";
import { IGenderComponent } from "@/features/Employees/EmployeesSettings/Masters/employee_masters";
import NewCustomModal from "@/shared/NewCustomModal";
import { genderForm } from "@/features/Employees/EmployeesSettings/constants";
import CustomModal from "@/shared/CustomModal";
import BulkCreatePreviewAndImportDataModal from "@/features/Employees/EmployeesSettings/Masters/Salutations/component/BulkCreateAndPreview";
import BulkCreateUploadAndInstructionsModal from "@/features/Employees/EmployeesSettings/Masters/Salutations/component/BulkCreateUploadAndInstructionsModal";

const formName = genderForm;

const GenderComponent: React.FC<IGenderComponent> = ({
  form,
  isModalOpen,
  toggleModalOpen,
  handleFormSubmit,
  fetchGendersData,
  handleOnCancel,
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
  bulkGenderResponse,
  toggleBulkCreateModal,
  handleOnImportSubmit,
  isBulkCreateModalOpen,
  isBulkCreateStep1,
  handleOnDownloadReport,
}) => {
  return (
    <AntdFlex vertical gap="middle" className="flex-1 ovf-y p-1">
      <AntdFlex justify="space-between">
        {/* Genders title */}
        <AntdRow>
          <AntdCol className="mr-1">
            <AntdFlex gap="small" align="center">
              <AntdTypography.Text className="fs-5 fw-bold">
                {translator("employeeMasters.gender.title")}
              </AntdTypography.Text>
              <AntdTooltip placement="right" title={translator("employeeMasters.gender.tooltip")}>
                <InfoCircleOutlined style={{ color: themeConfig.token.secondaryGrey }} />
              </AntdTooltip>
            </AntdFlex>
          </AntdCol>

          <AntdCol>
            {/* Search Bar */}
            <AntdInput
              className="rs-search-box fs-2 rs-search-box-clear wp-100"
              placeholder={translator("employeeMasters.gender.searchPlaceholder")}
              prefix={<SearchOutlined style={{ color: themeConfig.token.secondaryGrey }} />}
              onChange={(e) => handleOnSearch && handleOnSearch(e.target.value)}
              allowClear
            />
          </AntdCol>
        </AntdRow>

        <AntdFlex gap="small" align="center">
          {/* Download Report button */}
          <AntdButton type="link" icon={<DownloadOutlined />} onClick={handleOnDownloadReport}>
            {translator("timetable.button.downloadReport")}
          </AntdButton>

          {/* Import button */}
          <AntdButton type="link" icon={<DiffOutlined />} onClick={toggleBulkCreateModal}>
            {translator("employeeMasters.salutations.import")}
          </AntdButton>

          {/* Add New Genders */}
          <AntdButton onClick={toggleModalOpen} type="primary">
            {translator("employeeMasters.gender.addGenderButton")}
          </AntdButton>
        </AntdFlex>
      </AntdFlex>

      <AntdFlex justify="space-between" className="flex-1 ovf-y">
        <CustomTable
          dataSource={fetchGendersData}
          columns={genderColumns()}
          isPagination={{
            showQuickJumper: true,
            showSizeChanger: true,
            pageSize: pageSize,
            current: currentPage,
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
          title={translator("employeeMasters.gender.createTitle")}
          primaryButtonText={translator("employeeMasters.createButton")}
          cancelText={translator("courseMaster.cancelButton")}
          handleOnCancel={handleOnCancel}
          className="rs-org-modal rs-org-modal-md scrollable-modal"
          centered={true}
        >
          <GenderModalBody
            form={form}
            formName={formName}
            title={translator("employeeMasters.salutations.create")}
            handleFormSubmit={handleFormSubmit}
          />
        </NewCustomModal>
      )}

      {isBulkCreateModalOpen && (
        <CustomModal
          className="full-screen-modal"
          title={translator("employeeMasters.gender.createBulkGendersTitle")}
          isOpen={isBulkCreateModalOpen}
          footer={null}
          closable={true}
          primaryButtonText={translator("employee.employeeRecord.modal.importButton")}
          cancelText={translator("employee.employeeRecord.modal.cancelButton")}
          handlePrimaryButtonClick={handleOnImportSubmit}
          isPrimaryButtonDisabled={!bulkGenderResponse?.can_import}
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
              bulkEmployeeResponse={bulkGenderResponse}
              handleBulkCreateSelectedStep={handleBulkCreateSelectedStep}
              employeesFormFields={undefined}
            />
          )}
        </CustomModal>
      )}
    </AntdFlex>
    // </AntdCard>
  );
};
export default GenderComponent;
