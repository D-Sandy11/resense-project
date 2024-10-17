import { ImportOutlined, DiffOutlined, DownloadOutlined, SearchOutlined } from "@/core/AntdIconsWrappers";
import { AntdFlex, AntdButton, AntdTypography, AntdInput, AntdCol, AntdRow } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import React from "react";
import { categoryColumns } from "../utils";
import { CustomTable } from "@/shared/CustomTable";
// import NewCustomModal from "@/shared/NewCustomModal";
import { themeConfig } from "@/ThemeConfig";

const GeneralSessionsComponent: React.FC = ({ data, handleOnSearch, isModalOpen }) => {
  return (
    <>
      <AntdFlex vertical gap={12} className="flex-1 ovf-y" style={{ padding: "19px" }}>
        <AntdFlex justify="space-between" align="center">
          <AntdTypography.Title level={5} className="fw-bold">
            {/* {translator("questionBank.title")} */}
            General Sessions
          </AntdTypography.Title>
        </AntdFlex>
        <AntdFlex vertical gap="middle" className="rs-card bg-light flex-1 ovf-y px-1 pt-1">
          {/* </AntdCol> */}

          <AntdFlex justify="flex-end">
            <AntdButton
              className="rs-org-btn-icon"
              type="link"
              disabled={!false}
              icon={<DownloadOutlined />}
              onClick={() => {}}
            >
              {translator("timetable.button.downloadReport")}
            </AntdButton>
            <AntdButton type="link" icon={<ImportOutlined />}>
              {translator("timetable.button.create")}
            </AntdButton>
            <AntdButton type="link" disabled icon={<DiffOutlined />}>
              {translator("timetable.button.bulkImport")}
            </AntdButton>
          </AntdFlex>
          {/* 
          <AntdFlex>
            <CustomTable dataSource={mockDataSource} columns={categoryColumns()} isPagination={false} />
          </AntdFlex> */}

          <AntdRow gutter={70}>
            <AntdCol span={9} className="ml-1 mt-1">
              <AntdInput
                allowClear
                className="rs-search-box fs-3 py-0.5 rs-search-box-clear wp-100"
                placeholder={translator("evaluationTools.searchPlaceholder")}
                prefix={<SearchOutlined style={{ color: themeConfig.token.secondaryGrey }} />}
                onChange={(e) => handleOnSearch(e.target.value)}
              />
            </AntdCol>
          </AntdRow>

          {/* Table Section */}
          <AntdFlex className="flex-1 ovf-auto mt-1 mx-1">
            <CustomTable
              scroll={data && data.length ? { x: true, y: "true" } : { x: true }}
              dataSource={data}
              columns={categoryColumns()}
              isLoading={false}
              isPagination={{
                showQuickJumper: true,
                showSizeChanger: true,
                pageSize: 10,
                total: length,
                onChange: (page, pageSize) => {
                  //   setCurrentPage(page);
                  //   setPageSize(pageSize);
                },
              }}
              onChange={(pagination: { current?: number; pageSize?: number }, filters: Record<string, string[]>) => {
                // handleTableChange(pagination, filters); // Handle pagination and filters
              }}
              className="rs-org-scroll-table"
            />
          </AntdFlex>

          {/* {isModalOpen && } */}

          {/* <NewCustomModal
            form={form}
            formName={formName}
            title={translator("courseMaster.category.createTitle")}
            isOpen={isOpen}
            closable={false}
            footer={null}
            primaryButtonText={translator("courseMaster.createButton")}
            cancelText={translator("courseMaster.cancelButton")}
            handleOnCancel={() => {}}
            className="rs-org-modal rs-org-modal-md"
            children={undefined}
          > */}
          {/* <CourseCategoryModalBody
              formName={""}
              isDeleteAction={false}
              form={[]}
              selectedSubFacultyValue={selectedSubFacultyValue}
              selectedSubFacultyLabel={selectedSubFacultyLabel}
              handleFormSubmit={handleFormSubmit}
              initialValues={initialValue}
            /> */}
          {/* </NewCustomModal> */}
        </AntdFlex>
      </AntdFlex>
    </>
  );
};

export default GeneralSessionsComponent;
