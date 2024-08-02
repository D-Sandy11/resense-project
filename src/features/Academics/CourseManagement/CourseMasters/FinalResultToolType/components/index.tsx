import React from "react";

import ResultToolTypeModalBody from "@/features/Academics/CourseManagement/CourseMasters/FinalResultToolType/components/ResultToolTypeModalBody";

import { AntdButton, AntdCol, AntdFlex, AntdRow, Typography } from "@/core/AntdWrappers";
import { ImportOutlined, DiffOutlined, DownloadOutlined } from "@/core/AntdIconsWrappers";
import { CustomTable } from "@/shared/CustomTable";
import NewCustomModal from "@/shared/NewCustomModal";
import translator from "@/i18n/translator";

import {
  categoryColumns,
  initialValue,
} from "@/features/Academics/CourseManagement/CourseMasters/FinalResultToolType/utils";

import { IResultToolTypeComponentProps } from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";
import { CREATE_FORM } from "@/features/Academics/CourseManagement/CourseMasters/FinalResultToolType/constant";

const formName = CREATE_FORM;
const { Text } = Typography;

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
      <AntdFlex vertical gap="middle" className="flex-1 ovf-y p-1">
        <AntdFlex justify="space-between" align="center">
          <Text className="fs-5 fw-bold">{translator("courseMaster.result_tool_type.title")}</Text>
          <AntdButton onClick={toggleModalOpen} type="primary">
            {translator("courseMaster.result_tool_type.addButton")}
          </AntdButton>
        </AntdFlex>
        <AntdRow>
          <AntdCol span={10} offset={15}>
            <AntdButton type="link" disabled icon={<ImportOutlined />}>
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
              onClick={handleOnDownload}
            >
              {" "}
              {translator("courseMaster.download")}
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
