import React from "react";

import CourseCategoryModalBody from "@/features/Academics/CourseManagement/CourseMasters/CourseCategory/components/CourseCategoryModelBody";
import BulkCreateUploadAndInstructionsModal from "@/features/Employees/EmployeesSettings/Masters/Salutations/component/BulkCreateUploadAndInstructionsModal";
import BulkCreatePreviewAndImportDataModal from "@/features/Employees/EmployeesSettings/Masters/Salutations/component/BulkCreateAndPreview";

import { AntdButton, AntdCol, AntdFlex, AntdInput, AntdRow, AntdSelect, AntdTypography } from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import NewCustomModal from "@/shared/NewCustomModal";
import CustomModal from "@/shared/CustomModal";
import { ImportOutlined, DiffOutlined, DownloadOutlined, SearchOutlined } from "@/core/AntdIconsWrappers";
import translator from "@/i18n/translator";

import {
  categoryColumns,
  tableColumns,
} from "@/features/Academics/CourseManagement/CourseMasters/CourseCategory/utils";

import {
  ICourseCatgoriesComponentProps,
  ISubFaculty,
} from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";
import { CREATE_FORM } from "@/features/Academics/CourseManagement/CourseMasters/CourseCategory/constant";
import { themeConfig } from "@/ThemeConfig";

const formName = CREATE_FORM;
const { Text } = AntdTypography;

const CourseCatgoriesComponent: React.FC<ICourseCatgoriesComponentProps> = ({
  form,
  isModalOpen,
  sub_faculties,
  dataSource,
  toggleModalOpen,
  handleFormSubmit,
  handleOnCancel,
  handleSubfacultyChange,
  selectedSubFacultyLabel,
  selectedSubFacultyValue,
  fetchCourseCategoriesData,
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
  bulkCourseCategoryResponse,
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
          <AntdFlex gap={3}>
            <Text className="fs-5 fw-bold">{translator("courseMaster.category.title")}</Text>

            {/* Search Box */}
            <AntdInput
              className="mx-1 rs-search-box fs-2 rs-search-box-clear wp-100"
              placeholder={translator("courseMaster.category.searchPlaceholder")}
              prefix={<SearchOutlined style={{ color: themeConfig.token.secondaryGrey }} />}
              onChange={(e) => handleOnSearch && handleOnSearch(e.target.value)}
              allowClear
            />
          </AntdFlex>

          <AntdButton onClick={toggleModalOpen} type="primary">
            {translator("courseMaster.category.addButton")}
          </AntdButton>
        </AntdFlex>

        <AntdRow gutter={16}>
          <AntdCol span={6}>
            <CustomAsteriskMark value={translator("courseMaster.category.sub_faculty")} />
            <AntdSelect
              placeholder={translator("courseMaster.category.selectSubFaculty")}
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
            dataSource={fetchCourseCategoriesData || []}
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
            title={translator("courseMaster.category.createTitle")}
            isOpen={isModalOpen}
            closable={false}
            footer={null}
            primaryButtonText={translator("courseMaster.createButton")}
            cancelText={translator("courseMaster.cancelButton")}
            handleOnCancel={handleOnCancel}
            className="rs-org-modal rs-org-modal-md"
          >
            <CourseCategoryModalBody
              formName={formName}
              isDeleteAction={false}
              form={form}
              selectedSubFacultyValue={selectedSubFacultyValue}
              selectedSubFacultyLabel={selectedSubFacultyLabel}
              subFaculties={sub_faculties}
              handleFormSubmit={handleFormSubmit}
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
            isPrimaryButtonDisabled={!bulkCourseCategoryResponse?.can_import}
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
                bulkEmployeeResponse={bulkCourseCategoryResponse}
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

export default CourseCatgoriesComponent;
