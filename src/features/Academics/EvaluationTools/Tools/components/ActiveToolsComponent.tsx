import React from "react";

import { IActiveToolsComponent } from "@/features/Academics/EvaluationTools/Tools/Tools";
import ToolsModalBody from "@/features/Academics/EvaluationTools/Tools/components/ToolsModalBody";

import { AntdButton, AntdCol, AntdFlex, AntdRow, AntdInput, AntdTypography } from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";
import NewCustomModal from "@/shared/NewCustomModal";
import translator from "@/i18n/translator";

import { initialValue, toolsColumns } from "@/features/Academics/EvaluationTools/Tools/utils";
import { CREATE_FORM } from "@/features/Academics/EvaluationTools/Tools/constants";
import { SearchOutlined } from "@/core/AntdIconsWrappers";
import { themeConfig } from "@/ThemeConfig";

const formName = CREATE_FORM;

const ActiveToolsComponent: React.FC<IActiveToolsComponent> = ({
  data,
  isLoading,
  form,
  isModalOpen,
  chooseMethodValues,
  handleOnCancel,
  toggleModalOpen,
  title,
  handleFormSubmit,
  length,
  selectedEduLevel,
  selectedEduLevelLabel,
  pageSize,
  setPageSize,
  setCurrentPage,
  handleOnSearch,
  handleTableChange,
  transformToolData,
}) => {
  return (
    <AntdFlex vertical className="flex-1 ovf-y">
      {/* Title Section */}
      <AntdFlex justify="space-between" align="center" className="pl-1 pt-1 pr-1">
        {/* Title Section */}
        <AntdTypography.Title level={5} className="fw-bold">
          {title}
        </AntdTypography.Title>

        {/* Buttons Section */}
        <AntdFlex>
          <AntdButton disabled style={{ backgroundColor: "#a7bfed", color: "white" }}>
            {translator("evaluationTools.import")}
          </AntdButton>
          <AntdButton onClick={toggleModalOpen} className="ml-1" type="primary">
            {translator("evaluationTools.newTool")}
          </AntdButton>
        </AntdFlex>
      </AntdFlex>

      {/* Search Section */}
      <AntdRow gutter={70}>
        <AntdCol span={9} className="ml-1 mt-1">
          <AntdInput
            className="rs-search-box fs-3 p-0.5 rs-search-box-clear wp-100"
            placeholder={translator("evaluationTools.searchPlaceholder")}
            prefix={<SearchOutlined className="pr-0.5" style={{ color: themeConfig.token.secondaryGrey }} />}
            onChange={(e) => handleOnSearch(e.target.value)}
            allowClear
          />
        </AntdCol>
      </AntdRow>

      {/* Table Section */}
      <AntdFlex className="flex-1 ovf-auto mt-1 mx-1">
        <CustomTable
          scroll={data && data.length ? { x: true, y: "true" } : { x: true }}
          dataSource={data}
          columns={toolsColumns()}
          isLoading={isLoading}
          isPagination={{
            showQuickJumper: true,
            showSizeChanger: true,
            pageSize: pageSize,
            total: length,
            onChange: (page, pageSize) => {
              setCurrentPage(page);
              setPageSize(pageSize);
            },
          }}
          onChange={(pagination: { current?: number; pageSize?: number }, filters: Record<string, string[]>) => {
            handleTableChange(pagination, filters); // Handle pagination and filters
          }}
          className="rs-org-scroll-table"
        />
      </AntdFlex>
      {isModalOpen && (
        <NewCustomModal
          form={form}
          formName={formName}
          title={translator("evaluationTools.createTitle")}
          isOpen={isModalOpen}
          closable={false}
          footer={null}
          primaryButtonText={translator("courseMaster.createButton")}
          cancelText={translator("courseMaster.cancelButton")}
          handleOnCancel={handleOnCancel}
          className="rs-org-modal rs-org-modal-md scrollable-modal"
          centered={true}
        >
          <ToolsModalBody
            formName={formName}
            isDeleteAction={false}
            form={form}
            title={translator("evaluationTools.createTitle")}
            initialValues={initialValue}
            chooseMethodValues={chooseMethodValues}
            handleFormSubmit={handleFormSubmit}
            selectedEduLevel={selectedEduLevel}
            selectedEduLevelLabel={selectedEduLevelLabel}
            transformToolData={transformToolData}
          />
        </NewCustomModal>
      )}
    </AntdFlex>
  );
};

export default ActiveToolsComponent;
