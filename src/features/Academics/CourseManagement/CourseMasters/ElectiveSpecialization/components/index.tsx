import React from "react";

import ElectiveSpecializationModalBody from "@/features/Academics/CourseManagement/CourseMasters/ElectiveSpecialization/components/ElectiveSpecializationModalBody";

import { AntdButton, AntdCol, AntdFlex, AntdInput, AntdRow, AntdSelect, AntdTypography } from "@/core/AntdWrappers";
import { ImportOutlined, DownloadOutlined, SearchOutlined } from "@/core/AntdIconsWrappers";
import { CustomTable } from "@/shared/CustomTable";
import CustomModal from "@/shared/CustomModal";
import NewCustomModal from "@/shared/NewCustomModal";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import translator from "@/i18n/translator";

import {
  electiveSpecializationColumns,
  tableColumns,
} from "@/features/Academics/CourseManagement/CourseMasters/ElectiveSpecialization/utils";

import {
  IElectiveSpecializationComponentProps,
  ISubFaculty,
} from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";
import { CREATE_FORM } from "@/features/Academics/CourseManagement/CourseMasters/ElectiveSpecialization/constant";
import { themeConfig } from "@/ThemeConfig";

import BulkCreateUploadAndInstructionsModal from "@/features/Employees/EmployeesSettings/Masters/Salutations/component/BulkCreateUploadAndInstructionsModal";
import BulkCreatePreviewAndImportDataModal from "@/features/Employees/EmployeesSettings/Masters/Salutations/component/BulkCreateAndPreview";

const formName = CREATE_FORM;
const { Text } = AntdTypography;

const ElectiveSpecializationComponent: React.FC<IElectiveSpecializationComponentProps> = ({
  form,
  isModalOpen,
  sub_faculties,
  dataSource,
  toggleModalOpen,
  handleFormSubmit,
  handleOnCancel,
  handleSubfacultyChange,
  selectedSubFacultyLabel,
  fetchElectiveSpecializationsData,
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
  bulkElectiveSpecializationResponse,
  toggleBulkCreateModal,
  handleOnImportSubmit,
  isBulkCreateModalOpen,
  isBulkCreateStep1,
  handleOnDownloadReport,
}) => {
  return (
    <>
      <AntdFlex vertical gap="middle" className="flex-1 ovf-y p-1 wp100">
        <AntdFlex justify="space-between" align="center">
          <AntdFlex gap={3}>
            <Text className="fs-5 fw-bold wp100">{translator("courseMaster.elective_specialization.title")}</Text>

            {/* Search Box */}
            <AntdInput
              className="mx-1 rs-search-box fs-3 rs-search-box-clear wp100"
              placeholder={translator("courseMaster.elective_specialization.searchPlaceholder")}
              prefix={<SearchOutlined style={{ color: themeConfig.token.secondaryGrey }} />}
              onChange={(e) => handleOnSearch && handleOnSearch(e.target.value)}
              allowClear
            />
          </AntdFlex>

          <AntdButton onClick={toggleModalOpen} type="primary">
            {translator("courseMaster.elective_specialization.addButton")}
          </AntdButton>
        </AntdFlex>

        <AntdRow gutter={16}>
          <AntdCol span={6}>
            <CustomAsteriskMark value={translator("courseMaster.elective_specialization.sub_faculty")} />
            <AntdSelect
              placeholder={translator("courseMaster.elective_specialization.selectSubFaculty")}
              onChange={(value, option) => handleSubfacultyChange(value, option as ISubFaculty)}
              options={sub_faculties}
              className="wp100"
              value={selectedSubFacultyLabel}
            />
          </AntdCol>
        </AntdRow>
        <AntdFlex justify="flex-end">
          <AntdButton type="link" icon={<ImportOutlined />} onClick={toggleBulkCreateModal}>
            {translator("courseMaster.importData")}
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
            dataSource={fetchElectiveSpecializationsData || []}
            columns={electiveSpecializationColumns()}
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
            title={translator("courseMaster.elective_specialization.createTitle")}
            isOpen={isModalOpen}
            closable={false}
            footer={null}
            primaryButtonText={translator("courseMaster.createButton")}
            cancelText={translator("courseMaster.cancelButton")}
            handleOnCancel={handleOnCancel}
            className="rs-org-modal rs-org-modal-md scrollable-modal"
            centered={true}
          >
            <ElectiveSpecializationModalBody
              formName={formName}
              form={form}
              handleFormSubmit={handleFormSubmit}
              sub_faculties={sub_faculties}
            />
          </NewCustomModal>
        )}

        {isBulkCreateModalOpen && (
          <CustomModal
            className="full-screen-modal"
            title={translator("courseMaster.elective_specialization.createBulkTitle")}
            isOpen={isBulkCreateModalOpen}
            footer={null}
            closable={true}
            primaryButtonText={translator("employee.employeeRecord.modal.importButton")}
            cancelText={translator("employee.employeeRecord.modal.cancelButton")}
            handlePrimaryButtonClick={handleOnImportSubmit}
            isPrimaryButtonDisabled={!bulkElectiveSpecializationResponse?.can_import}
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
                bulkEmployeeResponse={bulkElectiveSpecializationResponse}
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

export default ElectiveSpecializationComponent;
