import React from "react";

import ResultToolTypeModalBody from "@/features/Academics/CourseManagement/CourseMasters/FinalResultToolType/components/ResultToolTypeModalBody";

import { AntdButton, AntdFlex, AntdInput, AntdTypography } from "@/core/AntdWrappers";
import { ImportOutlined, DiffOutlined, DownloadOutlined, SearchOutlined } from "@/core/AntdIconsWrappers";
import { CustomTable } from "@/shared/CustomTable";
import NewCustomModal from "@/shared/NewCustomModal";
import translator from "@/i18n/translator";

import {
  categoryColumns,
  tableColumns,
} from "@/features/Academics/CourseManagement/CourseMasters/FinalResultToolType/utils";

import { IResultToolTypeComponentProps } from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";
import { CREATE_FORM } from "@/features/Academics/CourseManagement/CourseMasters/FinalResultToolType/constant";
import CustomModal from "@/shared/CustomModal";
import BulkCreateUploadAndInstructionsModal from "@/features/Employees/EmployeesSettings/Masters/Salutations/component/BulkCreateUploadAndInstructionsModal";
import BulkCreatePreviewAndImportDataModal from "@/features/Employees/EmployeesSettings/Masters/Salutations/component/BulkCreateAndPreview";
import { themeConfig } from "@/ThemeConfig";

const formName = CREATE_FORM;
const { Text } = AntdTypography;

const ResultToolTypeComponent: React.FC<IResultToolTypeComponentProps> = ({
  form,
  isModalOpen,
  dataSource,
  toggleModalOpen,
  handleFormSubmit,
  fetchFinalResultToolTypesData,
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
  bulkFinalResultToolTypeResponse,
  toggleBulkCreateModal,
  handleOnImportSubmit,
  isBulkCreateModalOpen,
  isBulkCreateStep1,
  handleOnDownloadReport,
}) => {
  return (
    <>
      <AntdFlex vertical gap="middle" className="flex-1 ovf-y p-1">
        <AntdFlex justify="space-between" align="center">
          <AntdFlex>
            <Text className="fs-5 fw-bold">{translator("courseMaster.result_tool_type.title")}</Text>
            {/* Search Bar */}
            <AntdInput
              className="mx-1 rs-search-box fs-2 rs-search-box-clear wp-100"
              placeholder={translator("courseMaster.result_tool_type.searchPlaceholder")}
              prefix={<SearchOutlined style={{ color: themeConfig.token.secondaryGrey }} />}
              onChange={(e) => handleOnSearch && handleOnSearch(e.target.value)}
              allowClear
            />
          </AntdFlex>

          <AntdButton onClick={toggleModalOpen} type="primary">
            {translator("courseMaster.result_tool_type.addButton")}
          </AntdButton>
        </AntdFlex>

        <AntdFlex justify="flex-end">
          <AntdButton type="link" icon={<ImportOutlined />} onClick={toggleBulkCreateModal}>
            {translator("courseMaster.importData")}
          </AntdButton>
          <AntdButton type="link" disabled icon={<DiffOutlined />}>
            {translator("courseMaster.bulkEdit")}
          </AntdButton>
          <AntdButton
            className="rs-org-btn-icon"
            type="link"
            disabled={!dataSource.length}
            icon={<DownloadOutlined />}
            onClick={handleOnDownloadReport}
          >
            {translator("courseMaster.download")}
          </AntdButton>
        </AntdFlex>

        <AntdFlex className="flex-1 ovf-y">
          <CustomTable
            dataSource={fetchFinalResultToolTypesData || []}
            columns={categoryColumns()}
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
            title={translator("courseMaster.result_tool_type.createTitle")}
            isOpen={isModalOpen}
            closable={false}
            footer={null}
            primaryButtonText={translator("courseMaster.createButton")}
            cancelText={translator("courseMaster.cancelButton")}
            handleOnCancel={handleOnCancel}
            className="rs-org-modal rs-org-modal-md scrollable-modal"
          >
            <ResultToolTypeModalBody
              formName={formName}
              isDeleteAction={false}
              form={form}
              handleFormSubmit={handleFormSubmit}
            />
          </NewCustomModal>
        )}

        {isBulkCreateModalOpen && (
          <CustomModal
            className="full-screen-modal"
            title={translator("courseMaster.result_tool_type.createBulkTitle")}
            isOpen={isBulkCreateModalOpen}
            footer={null}
            closable={true}
            primaryButtonText={translator("employee.employeeRecord.modal.importButton")}
            cancelText={translator("employee.employeeRecord.modal.cancelButton")}
            handlePrimaryButtonClick={handleOnImportSubmit}
            isPrimaryButtonDisabled={!bulkFinalResultToolTypeResponse?.can_import}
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
                bulkEmployeeResponse={bulkFinalResultToolTypeResponse}
                handleBulkCreateSelectedStep={handleBulkCreateSelectedStep}
                employeesFormFields={undefined}
              />
            )}
          </CustomModal>
        )}
      </AntdFlex>
    </>
  );
};

export default ResultToolTypeComponent;
