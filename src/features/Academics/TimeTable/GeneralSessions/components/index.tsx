import React from "react";

import CreateGeneralSessionModal from "./CreateSessionModal";
import BulkCreateUploadAndInstructionsModal from "./CreateBulkInstructions";
import BulkCreatePreviewAndImportDataModal from "./BulkCreateAndPreview";

import { DiffOutlined, DownloadOutlined, SearchOutlined } from "@/core/AntdIconsWrappers";
import { AntdFlex, AntdButton, AntdTypography, AntdInput, Breadcrumb } from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";
import NewCustomModal from "@/shared/NewCustomModal";
import CustomModal from "@/shared/CustomModal";
import { themeConfig } from "@/ThemeConfig";
import translator from "@/i18n/translator";

import { categoryColumns, tableColumns } from "../utils";

import { CREATE_FORM } from "../constants";
import { IGeneralSessionsComponentProps } from "../GeneralSession";

const GeneralSessionsComponent: React.FC<IGeneralSessionsComponentProps> = ({
  form,
  data,
  handleOnSearch,
  toggleModal,
  isModalOpen,
  setCurrentPage,
  setPageSize,
  handleTableChange,
  handleFormSubmit,
  handleOnCancel,
  isLoading,
  pageSize,
  totalRecords,
  handleOnDownloadReport,
  isBulkCreateModalOpen,
  toggleBulkCreateModal,
  handleOnImportSubmit,
  bulkEmployeeResponse,
  handleBulkCreateCancel,
  isBulkCreateStep1,
  handleOnDownload,
  handleFileUpload,
  handleBulkCreateSelectedStep,
}) => {
  return (
    <AntdFlex vertical gap={12} className="flex-1 ovf-y" style={{ padding: "19px" }}>
      <AntdFlex justify="space-between" align="center">
        <AntdFlex align="center">
          <AntdTypography.Title level={5} className="fw-bold">
            {translator("timetable.childTitle1")}
          </AntdTypography.Title>
          <Breadcrumb
            style={{ fontSize: "12px", marginLeft: "8px", paddingTop: "3px", display: "flex", alignItems: "center" }} // Adjust margin and alignment
            items={[
              {
                title: translator("timetable.breadcrumb.parent"),
              },
              {
                title: translator("timetable.breadcrumb.child"),
              },
              {
                title: <span style={{ color: "blue" }}>{translator("timetable.breadcrumb.page")}</span>,
              },
            ]}
          />
        </AntdFlex>
        <AntdButton onClick={toggleModal} type="primary">
          {translator("timetable.button.createGeneralSession")}
        </AntdButton>
      </AntdFlex>
      <AntdFlex vertical gap="middle" className="rs-card bg-light pl-1 pt-1 pb-1">
        <AntdFlex justify="space-between">
          <AntdInput
            allowClear
            className="rs-search-box fs-3 py-0.5 rs-search-box-clear wp-100"
            placeholder={translator("timetable.placeholder.searchPlaceholder")}
            prefix={<SearchOutlined style={{ color: themeConfig.token.secondaryGrey }} />}
            onChange={(e) => handleOnSearch(e.target.value)}
          />
          <AntdFlex>
            <AntdButton className="rs-org-btn-icon" type="link" onClick={toggleBulkCreateModal} icon={<DiffOutlined />}>
              {translator("timetable.button.bulkImport")}
            </AntdButton>
            <AntdButton
              className="rs-org-btn-icon"
              type="link"
              disabled={false}
              icon={<DownloadOutlined />}
              onClick={handleOnDownloadReport}
            >
              {translator("timetable.button.downloadReport")}
            </AntdButton>
          </AntdFlex>
        </AntdFlex>
        <AntdFlex className="flex-1 ovf-auto mr-1">
          <CustomTable
            scroll={{ x: true, y: "true" }}
            dataSource={data}
            columns={categoryColumns()}
            isLoading={isLoading}
            isPagination={{
              total: totalRecords,
              showQuickJumper: true,
              showSizeChanger: true,
              pageSize: pageSize,
              showTotal: (total, range) => (
                <AntdFlex className="pagination-total" gap={15}>
                  <AntdTypography.Text>
                    {translator("employee.employeeRecord.showing")}
                    <AntdTypography.Text strong>{range[1]}</AntdTypography.Text>{" "}
                    {translator("employee.employeeRecord.of")} {total}
                  </AntdTypography.Text>
                </AntdFlex>
              ),
              pageSizeOptions: ["10", "20", "50", "100", "200", "500"],
              onChange: (page, pageSize) => {
                setCurrentPage(page);
                setPageSize(pageSize);
              },
            }}
            onChange={(pagination: { current: number; pageSize: number }, filters: Record<string, string[]>) => {
              handleTableChange(pagination, filters);
            }}
            className="rs-org-scroll-table custom-pagination"
          />
        </AntdFlex>
        {isModalOpen && (
          <NewCustomModal
            form={form}
            formName={CREATE_FORM}
            title={translator("timetable.generalSessionTitle")}
            isOpen={isModalOpen}
            closable={false}
            centered={true}
            primaryButtonText={translator("timetable.button.create")}
            cancelText={translator("timetable.button.cancel")}
            handleOnCancel={handleOnCancel}
            className="rs-org-modal rs-org-modal-sm scrollable-modal"
          >
            <CreateGeneralSessionModal form={form} formName={CREATE_FORM} handleFormSubmit={handleFormSubmit} />
          </NewCustomModal>
        )}
        {isBulkCreateModalOpen && (
          <CustomModal
            className="full-screen-modal"
            title={translator("timetable.modal.createBulkGeneralSession")}
            isOpen={isBulkCreateModalOpen}
            footer={null}
            closable={true}
            primaryButtonText={translator("employee.employeeRecord.modal.importButton")}
            cancelText={translator("employee.employeeRecord.modal.cancelButton")}
            handlePrimaryButtonClick={handleOnImportSubmit}
            isPrimaryButtonDisabled={!bulkEmployeeResponse?.can_import}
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
                bulkEmployeeResponse={bulkEmployeeResponse}
                handleBulkCreateSelectedStep={handleBulkCreateSelectedStep}
              />
            )}
          </CustomModal>
        )}
      </AntdFlex>
    </AntdFlex>
  );
};

export default GeneralSessionsComponent;
