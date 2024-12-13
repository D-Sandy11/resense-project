import React from "react";

import CreateGeneralSessionModal from "./CreateAcademicHolidays";
import BulkCreateUploadAndInstructionsModal from "./BulkCreateUploadAndInstructionsModal";
import BulkCreatePreviewAndImportDataModal from "./BulkCreatePreviewAndImportDataModal";

import NewCustomModal from "@/shared/NewCustomModal";
import { CustomTable } from "@/shared/CustomTable";
import { SearchOutlined, DownloadOutlined, DiffOutlined } from "@/core/AntdIconsWrappers";
import {
  AntdFlex,
  AntdTypography,
  AntdInput,
  AntdButton,
  AntdSelect,
  AntdForm,
  AntdCol,
  Breadcrumb,
} from "@/core/AntdWrappers";
import CustomModal from "@/shared/CustomModal";
import translator from "@/i18n/translator";

import { UNIVERSITY } from "@/features/Settings/constants";
import { AcademicHolidaysProps } from "../AcademicHolidays";
import { CREATE_FORM } from "../constants";

import { themeConfig } from "@/ThemeConfig";

const { Item } = AntdForm;

const AcademicHolidaysComponent: React.FC<AcademicHolidaysProps> = ({
  handleOnSearch,
  data,
  handleOnDownloadReport,
  toggleModal,
  toggleBulkCreateModal,
  isLoading,
  totalRecords,
  pageSize,
  setCurrentPage,
  setPageSize,
  handleTableChange,
  isModalOpen,
  handleOnCancel,
  handleFormSubmit,
  form,
  educationalUnitData,
  selectEducationalUnit,
  handleEducationalUnit,
  selectedEducationalUnit,
  establishmentYearsOptions,
  handleEstablishmentYearChange,
  selectedCalendarYear,
  setCalendarYear,
  dateRange,
  isBulkCreateModalOpen,
  handleOnImportSubmit,
  bulkEmployeeResponse,
  handleBulkCreateCancel,
  isBulkCreateStep1,
  orgType,
  handleBulkCreateSelectedStep,
  handleOnDownload,
  handleFileUpload,
  handleEducationalUnitChange,
  bulkCreateForm,
  handleBulkYearChange,
  tableColumns,
  bulkTableColumns,
  isImportBtnDisabled,
  isEstablishmentYearNull,
}) => {
  return (
    <>
      <AntdFlex vertical gap={12} className="flex-1 ovf-y">
        <AntdFlex>
          <AntdFlex justify="flex-end" align="center" flex={1} className="bg-light-blu p-0.25">
            {selectEducationalUnit === UNIVERSITY && (
              <AntdForm.Item
                required={false}
                label={translator("academicHolidays.labels.educationalUnit")}
                className="mb-0"
              >
                <AntdSelect
                  placeholder={translator("academicHolidays.placeholder.selectEducationaList")}
                  onChange={handleEducationalUnit}
                  value={selectedEducationalUnit}
                  options={educationalUnitData}
                  // onBlur={formik.handleBlur}
                  style={{
                    width: "14vw",
                    height: "24px",
                  }}
                  disabled={isEstablishmentYearNull}
                />
              </AntdForm.Item>
            )}
          </AntdFlex>
        </AntdFlex>
        <AntdFlex vertical className="px-1 pt-0.5 mb-1" gap={16}>
          <AntdFlex justify="space-between">
            <AntdFlex>
              <AntdTypography.Title level={5} className="fw-bold">
                {translator("academicHolidays.title")}
              </AntdTypography.Title>
              <Breadcrumb
                className="ml-0.5 pt-0.25 fs-3"
                items={[
                  {
                    title: translator("academicHolidays.breadcrumb.parent"),
                  },
                  {
                    title: translator("academicHolidays.breadcrumb.child"),
                  },
                  {
                    title: <span className="text-primary">{translator("academicHolidays.breadcrumb.page")}</span>,
                  },
                ]}
              />
            </AntdFlex>
            <AntdFlex>
              <AntdButton disabled={isEstablishmentYearNull} onClick={toggleModal} type="primary">
                {translator("academicHolidays.button.createHolidays")}
              </AntdButton>
            </AntdFlex>
          </AntdFlex>
          <AntdFlex vertical className="rs-card bg-light flex-1 ovf-y p-1" gap={16}>
            <AntdFlex vertical gap="middle" className="rs-card bg-light pl-1">
              <AntdCol>
                <AntdForm.Item
                  label={translator("academicHolidays.labels.calendarYear")}
                  required={false}
                  labelCol={{ span: 24 }} // Label spans the entire width, creating a new line
                  wrapperCol={{ span: 24 }} // Wrapper spans entire width as well
                  className="form-item"
                >
                  <AntdSelect
                    placeholder={translator("academicHolidays.placeholder.selectCalendarYear")}
                    onChange={handleEstablishmentYearChange}
                    value={selectedCalendarYear}
                    options={establishmentYearsOptions}
                    disabled={isEstablishmentYearNull}
                    className="wp100 mb-1"
                    style={{ width: "300px" }} // Inline styling to set width
                  />
                </AntdForm.Item>
              </AntdCol>
            </AntdFlex>
            <AntdFlex justify="space-between">
              <AntdInput
                allowClear
                className="rs-search-box fs-3 py-0.5 rs-search-box-clear wp-100"
                placeholder={translator("academicHolidays.placeholder.searchPlaceholder")}
                disabled={isEstablishmentYearNull}
                prefix={<SearchOutlined style={{ color: themeConfig.token.secondaryGrey }} />}
                onChange={(e) => handleOnSearch(e.target.value)}
              />
              <AntdFlex>
                <AntdButton
                  disabled={isEstablishmentYearNull}
                  type="link"
                  onClick={toggleBulkCreateModal}
                  icon={<DiffOutlined />}
                >
                  {translator("academicHolidays.button.bulkImport")}
                </AntdButton>
                <AntdButton
                  className="rs-org-btn-icon"
                  type="link"
                  disabled={isEstablishmentYearNull}
                  icon={<DownloadOutlined />}
                  onClick={handleOnDownloadReport}
                >
                  {translator("academicHolidays.button.downloadReport")}
                </AntdButton>
              </AntdFlex>
            </AntdFlex>
            <AntdFlex className="mt-1">
              <CustomTable
                scroll={{ x: "false", y: "true" }}
                dataSource={data}
                columns={tableColumns()}
                isLoading={isLoading}
                isPagination={{
                  total: totalRecords,
                  showQuickJumper: true,
                  pageSize: pageSize,
                  showSizeChanger: true,
                  pageSizeOptions: ["10", "20", "50", "100", "200", "500"],
                  onChange: (page, pageSize) => {
                    setCurrentPage(page);
                    setPageSize(pageSize);
                  },
                }}
                onChange={(pagination: { current: number; pageSize: number }) => {
                  handleTableChange(pagination);
                }}
                className="rs-org-scroll-table custom-pagination"
              />
            </AntdFlex>
            {isModalOpen && (
              <NewCustomModal
                form={form}
                formName={CREATE_FORM}
                title={translator("academicHolidays.modal.createAcademicHolidays")}
                isOpen={isModalOpen}
                closable={false}
                centered={true}
                primaryButtonText={translator("academicHolidays.button.create")}
                cancelText={translator("academicHolidays.button.cancel")}
                handleOnCancel={handleOnCancel}
                className="rs-org-modal rs-org-modal-md scrollable-modal"
              >
                <CreateGeneralSessionModal
                  educationalUnitData={educationalUnitData}
                  establishmentYearsOptions={establishmentYearsOptions}
                  form={form}
                  formName={CREATE_FORM}
                  handleFormSubmit={handleFormSubmit}
                  setCalendarYear={setCalendarYear}
                  dateRange={dateRange}
                  orgType={orgType}
                />
              </NewCustomModal>
            )}
            {isBulkCreateModalOpen && (
              <CustomModal
                className="full-screen-modal"
                title={translator("academicHolidays.button.bulkImport")}
                isOpen={isBulkCreateModalOpen}
                footer={null}
                closable={true}
                primaryButtonText={translator("academicHolidays.button.import")}
                cancelText={translator("academicHolidays.button.cancel")}
                handlePrimaryButtonClick={handleOnImportSubmit}
                isPrimaryButtonDisabled={!bulkEmployeeResponse?.can_import}
                handleOnCancel={handleBulkCreateCancel}
              >
                {isBulkCreateStep1 ? (
                  <BulkCreateUploadAndInstructionsModal
                    orgType={orgType}
                    employeeDropdownList={educationalUnitData}
                    establishmentYearsOptions={establishmentYearsOptions}
                    handleBulkCreateSelectedStep={handleBulkCreateSelectedStep}
                    handleOnDownload={handleOnDownload}
                    handleFileUpload={handleFileUpload}
                    handleEducationalUnitChange={handleEducationalUnitChange}
                    bulkCreateForm={bulkCreateForm}
                    handleBulkYearChange={handleBulkYearChange}
                    isImportBtnDisabled={isImportBtnDisabled}
                  />
                ) : (
                  <BulkCreatePreviewAndImportDataModal
                    tableColumns={bulkTableColumns}
                    handleFileUpload={handleFileUpload}
                    bulkEmployeeResponse={bulkEmployeeResponse}
                    handleBulkCreateSelectedStep={handleBulkCreateSelectedStep}
                  />
                )}
              </CustomModal>
            )}
          </AntdFlex>
        </AntdFlex>
      </AntdFlex>
    </>
  );
};

export default AcademicHolidaysComponent;
