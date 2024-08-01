import React from "react";
import { AntdButton, AntdCol, AntdFlex, AntdRow, AntdTypography } from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";
import translator from "@/i18n/translator";
import {
  categoryColumns,
  initialValue,
} from "@/features/Academics/CourseManagement/CourseMasters/FinalResultToolType/utils";
import NewCustomModal from "@/shared/NewCustomModal";
import ResultToolTypeModalBody from "@/features/Academics/CourseManagement/CourseMasters/FinalResultToolType/components/ResultToolTypeModalBody";
import { IResultToolTypeComponentProps } from "@/features/Academics/CourseManagement/CourseMasters/course_master";
import { ImportOutlined, DiffOutlined, DownloadOutlined } from "@/core/AntdIconsWrappers";

const ResultToolTypeComponent: React.FC<IResultToolTypeComponentProps> = ({
  form,
  isModalOpen,
  dataSource,
  toggleModalOpen,
  handleFormSubmit,
  handleOnCancel,
  handleOnDownload,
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
        <AntdRow>
          <AntdCol span={8} offset={16}>
            <AntdFlex gap="large" className="flex-1 ovf-y px-0">
              <AntdFlex gap="small">
                <ImportOutlined disabled />
                <AntdTypography.Text className="fs-3 form-label-text">Import Data</AntdTypography.Text>
              </AntdFlex>
              <AntdFlex gap="small">
                <DiffOutlined disabled />
                <AntdTypography.Text className="fs-3 form-label-text">Bulk Edit</AntdTypography.Text>
              </AntdFlex>
              <AntdFlex gap="small">
                <DownloadOutlined
                  disabled={!dataSource.length}
                  onClick={handleOnDownload}
                  style={{ cursor: "pointer" }}
                />
                <AntdTypography.Text className="fs-3 form-label-text">Download</AntdTypography.Text>
              </AntdFlex>
            </AntdFlex>
          </AntdCol>
        </AntdRow>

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
