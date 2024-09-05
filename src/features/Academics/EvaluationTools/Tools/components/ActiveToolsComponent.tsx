import React from "react";

import { IActiveToolsComponent } from "@/features/Academics/EvaluationTools/Tools/Tools";
import ToolsModalBody from "@/features/Academics/EvaluationTools/Tools/components/ToolsModalBody";

import { AntdButton, AntdCol, AntdFlex, AntdRow, AntdInput, AntdTypography } from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";
import NewCustomModal from "@/shared/NewCustomModal";
import translator from "@/i18n/translator";

import { initialValue, toolsColumns } from "@/features/Academics/EvaluationTools/Tools/utils";
import { CREATE_FORM } from "../constants";
import { SearchOutlined } from "@/core/AntdIconsWrappers";
import { themeConfig } from "@/ThemeConfig";

// const { Search } = AntdInput;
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
  selectedEduLevel,
  selectedEduLevelLabel,
  length,
  pageSize,
  setPageSize,
  setCurrentPage,
  handleOnSearch,
  transformToolData,
}) => {
  return (
    <AntdFlex vertical className="ovf-y">
      {/* Title Section */}
      <AntdFlex justify="space-between" align="center" className="mb-0.25 px-2 py-2">
        <AntdTypography.Title level={5} className="fw-bold">
          {title}
        </AntdTypography.Title>

        {/* Create A new Tool */}
        <AntdFlex>
          <AntdButton disabled type="default">
            {translator("evaluationTools.import")}
          </AntdButton>
          <AntdButton onClick={toggleModalOpen} className="ml-1" type="primary">
            {translator("evaluationTools.newTool")}
          </AntdButton>
        </AntdFlex>
      </AntdFlex>

      {/* Search Section */}
      <AntdRow gutter={50}>
        <AntdCol span={7} className="px-3 pl-4 ml-1">
          <AntdInput
            className="rs-search-box fs-2 py-0.5 rs-search-box-clear"
            placeholder={translator("evaluationTools.searchPlaceholder")}
            prefix={<SearchOutlined style={{ color: themeConfig.token.secondaryGrey }} />}
            onChange={(e) => handleOnSearch(e.target.value)}
            allowClear
          />
        </AntdCol>
      </AntdRow>

      {/* Table Section */}
      <AntdFlex className="flex-1 ovf-y m-1">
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
          className="rs-org-scroll-table"
        />
      </AntdFlex>

      {/* {isModalOpen && ( */}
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
        className="rs-org-modal rs-org-modal-md"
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
          // isModalOpen={isModalOpen}
        />
      </NewCustomModal>
      {/* )} */}
    </AntdFlex>
  );
};

export default ActiveToolsComponent;
