import React from "react";

import ResultToolTypeModalBody from "@/features/Academics/CourseManagement/CourseMasters/FinalResultToolType/components/ResultToolTypeModalBody";

import { AntdButton, AntdCol, AntdFlex, AntdRow, AntdSpace, AntdTypography } from "@/core/AntdWrappers";
import { ImportOutlined, DiffOutlined, DownloadOutlined } from "@/core/AntdIconsWrappers";
import { CustomTable } from "@/shared/CustomTable";
import NewCustomModal from "@/shared/NewCustomModal";
import translator from "@/i18n/translator";

import { IResultToolTypeComponentProps } from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";
import {
  categoryColumns,
  initialValue,
} from "@/features/Academics/CourseManagement/CourseMasters/FinalResultToolType/utils";
import { CREATE_FORM } from "@/features/Academics/CourseManagement/CourseMasters/FinalResultToolType/constant";

const formName = CREATE_FORM;

const ResultToolTypeComponent: React.FC<IResultToolTypeComponentProps> = ({
  form,
  isModalOpen,
  dataSource,
  toggleModalOpen,
  handleFormSubmit,
  handleOnCancel,
  handleOnDownload,
}) => {
  return (
    <>
      <AntdFlex vertical gap="large" className="flex-1 ovf-y px-1 py-1.5">
        <AntdFlex justify="space-between">
          <AntdTypography.Title level={4}>{translator("courseMaster.result_tool_type.title")}</AntdTypography.Title>
          <AntdButton onClick={toggleModalOpen} type="primary">
            {translator("courseMaster.result_tool_type.addButton")}
          </AntdButton>
        </AntdFlex>
        <AntdRow>
          <AntdCol span={10} offset={15}>
            <AntdButton
              type="link"
              disabled
              onClick={(e) => {
                e.preventDefault();
              }}
            >
              <AntdSpace>
                <ImportOutlined />
                {translator("courseMaster.importData")}
              </AntdSpace>
            </AntdButton>

            <AntdButton
              type="link"
              disabled
              onClick={(e) => {
                e.preventDefault();
              }}
            >
              <AntdSpace>
                <DiffOutlined />
                {translator("courseMaster.bulkEdit")}
              </AntdSpace>
            </AntdButton>

            <AntdButton
              type="link"
              disabled={!dataSource.length}
              onClick={(e) => {
                handleOnDownload;
                e.preventDefault();
              }}
            >
              <AntdSpace>
                <DownloadOutlined />
                {translator("courseMaster.download")}
              </AntdSpace>
            </AntdButton>
          </AntdCol>
        </AntdRow>

        <AntdFlex className="flex-1 ovf-y">
          <CustomTable dataSource={dataSource} columns={categoryColumns()} isPagination={false} className="wp100" />
        </AntdFlex>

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
