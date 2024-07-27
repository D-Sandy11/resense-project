import React from "react";
import { FormInstance } from "antd";
import { AntdButton, AntdFlex, AntdTypography } from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";
import translator from "@/i18n/translator";
import { categoryColumns, initialValue } from "../utils";
import { IResultToolTypeData } from "../../course_master";
import NewCustomModal from "@/shared/NewCustomModal";
import ResultToolTypeModalBody from "./ResultToolTypeModalBody";

interface CourseCatgoriesComponentProps {
  form: FormInstance;
  isModalOpen: boolean;
  dataSource: IResultToolTypeData[];
  toggleModalOpen: () => void;
  handleFormSubmit: () => void;
  handleOnCancel: () => void;
}

const ResultToolTypeComponent: React.FC<CourseCatgoriesComponentProps> = ({
  form,
  isModalOpen,
  dataSource,
  toggleModalOpen,
  handleFormSubmit,
  handleOnCancel,
}) => {
  const formName = "ResultToolType";
  return (
    <>
      <AntdFlex vertical gap="large" className="flex-1 ovf-y px-1 py-1.5">
        <AntdFlex justify="space-between">
          <AntdTypography.Title level={4}>{translator("courseMaster.result_tool_type.title")}</AntdTypography.Title>
          <AntdButton onClick={toggleModalOpen} type="primary">
            {translator("courseMaster.result_tool_type.addButton")}
          </AntdButton>
        </AntdFlex>

        <AntdFlex className="flex-1 ovf-y">
          <CustomTable dataSource={dataSource} columns={categoryColumns()} isPagination={false} className="wp100" />
        </AntdFlex>

        <NewCustomModal
          form={form}
          formName={formName}
          title={translator("courseMaster.result_tool_type.addButton")}
          isOpen={isModalOpen}
          closable={false}
          footer={null}
          width={700}
          primaryButtonText={translator("courseMaster.createButton")}
          cancelText={translator("courseMaster.cancelButton")}
          handleOnCancel={handleOnCancel}
          className="rs-org-modal rs-org-modal-md"
        >
          <ResultToolTypeModalBody
            formName={formName}
            isDeleteAction={false}
            form={form}
            handleFormSubmit={handleFormSubmit}
            initialValues={initialValue}
          />
        </NewCustomModal>
      </AntdFlex>
    </>
  );
};

export default ResultToolTypeComponent;
