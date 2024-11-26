import React from "react";

import { AntdButton, AntdCol, AntdFlex, AntdInput, AntdRow, AntdTypography } from "@/core/AntdWrappers";
import { DiffOutlined, DownloadOutlined, SearchOutlined } from "@/core/AntdIconsWrappers";

import { IMotherTonguesComponent } from "@/features/Employees/EmployeesSettings/Masters/MotherTongues/MotherTongues";
import MotherTonguesModalBody from "@/features/Employees/EmployeesSettings/Masters/MotherTongues/component/MotherTonguesModalBody";
import { motherTongueColumns } from "@/features/Employees/EmployeesSettings/Masters/MotherTongues/utils";
import { CREATE_MOTHER_TONGUES } from "@/features/Employees/EmployeesSettings/Masters/MotherTongues/constants";

import BulkCreatePreviewAndImportDataModal from "@/features/Employees/EmployeesSettings/Masters/Salutations/component/BulkCreateAndPreview";
import BulkCreateUploadAndInstructionsModal from "@/features/Employees/EmployeesSettings/Masters/Salutations/component/BulkCreateUploadAndInstructionsModal";

import translator from "@/i18n/translator";
import { themeConfig } from "@/ThemeConfig";
import { CustomTable } from "@/shared/CustomTable";
import NewCustomModal from "@/shared/NewCustomModal";
import CustomModal from "@/shared/CustomModal";
import { tableColumns } from "@/features/Employees/EmployeesSettings/Masters/Salutations/utils";

const { Text } = AntdTypography;
const formName = CREATE_MOTHER_TONGUES;

const MotherTonguesComponent: React.FC<IMotherTonguesComponent> = ({
  toggleModalOpen,
  isModalOpen,
  form,
  handleOnCancel,
  handleFormSubmit,
  removeField,
  addNewField,
  motherTonguesData,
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
  bulkMotherTongueResponse,
  toggleBulkCreateModal,
  handleOnImportSubmit,
  isBulkCreateModalOpen,
  isBulkCreateStep1,
  handleOnDownloadReport,
}) => {
  return (
    <AntdFlex vertical gap="middle" className="flex-1 ovf-y p-1">
      <AntdFlex justify="space-between">
        {/* Mother Tongue Title */}
        <AntdFlex gap="small" align="center">
          <AntdRow className="mb-0">
            <AntdCol className="mr-1">
              <Text className="fs-5 fw-bold">{translator("employeeMasters.motherTongues.title")}</Text>
            </AntdCol>

            <AntdCol>
              {/* Search Bar */}
              <AntdInput
                className="rs-search-box fs-2 rs-search-box-clear wp-100"
                placeholder={translator("employeeMasters.motherTongues.searchPlaceholder")}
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
            {translator("employeeMasters.motherTongues.import")}
          </AntdButton>

          {/* Add New Mother Tongue */}
          <AntdButton onClick={toggleModalOpen} type="primary">
            {translator("employeeMasters.motherTongues.addNewMotherTongue")}
          </AntdButton>
        </AntdFlex>
      </AntdFlex>

      <AntdFlex justify="space-between" className="flex-1 ovf-y">
        <CustomTable
          dataSource={motherTonguesData || []}
          columns={motherTongueColumns()}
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
          title={translator("employeeMasters.motherTongues.create")}
          primaryButtonText={translator("courseMaster.createButton")}
          cancelText={translator("courseMaster.cancelButton")}
          handleOnCancel={handleOnCancel}
          className="rs-org-modal rs-org-modal-md scrollable-modal"
          centered={true}
        >
          <MotherTonguesModalBody
            removeField={removeField}
            addNewField={addNewField}
            form={form}
            formName={formName}
            title={translator("employeeMasters.motherTongues.create")}
            handleFormSubmit={handleFormSubmit}
          />
        </NewCustomModal>
      )}

      {isBulkCreateModalOpen && (
        <CustomModal
          className="full-screen-modal"
          title={translator("employeeMasters.motherTongues.createBulkMotherTonguesTitle")}
          isOpen={isBulkCreateModalOpen}
          footer={null}
          closable={true}
          primaryButtonText={translator("employee.employeeRecord.modal.importButton")}
          cancelText={translator("employee.employeeRecord.modal.cancelButton")}
          handlePrimaryButtonClick={handleOnImportSubmit}
          isPrimaryButtonDisabled={!bulkMotherTongueResponse?.can_import}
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
              bulkEmployeeResponse={bulkMotherTongueResponse}
              handleBulkCreateSelectedStep={handleBulkCreateSelectedStep}
              employeesFormFields={undefined}
            />
          )}
        </CustomModal>
      )}
    </AntdFlex>
  );
};

export default MotherTonguesComponent;
