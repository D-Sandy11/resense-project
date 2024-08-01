import React from "react";

import CourseCategoryModalBody from "@/features/Academics/CourseManagement/CourseMasters/CourseCategory/components/CourseCategoryModelBody";

import { AntdButton, AntdCol, AntdFlex, AntdRow, AntdSelect, AntdSpace, AntdTypography } from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import NewCustomModal from "@/shared/NewCustomModal";
import { ImportOutlined, DiffOutlined, DownloadOutlined } from "@/core/AntdIconsWrappers";

import translator from "@/i18n/translator";

import {
  categoryColumns,
  initialValue,
} from "@/features/Academics/CourseManagement/CourseMasters/CourseCategory/utils";

import {
  ICourseCatgoriesComponentProps,
  ISubFaculty,
} from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";
import { CREATE_FORM } from "@/features/Academics/CourseManagement/CourseMasters/CourseCategory/constant";

const formName = CREATE_FORM;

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
  handleOnDownload,
}) => {
  return (
    <>
      <AntdFlex vertical gap="middle" className="flex-1 ovf-y px-1 py-1.5">
        <AntdFlex justify="space-between">
          <AntdTypography.Title level={4}>{translator("courseMaster.category.title")}</AntdTypography.Title>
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
              options={sub_faculties.map((unit) => ({
                value: unit.value,
                label: unit.label,
              }))}
              className="wp100"
              value={selectedSubFacultyLabel}
            />
          </AntdCol>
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
            handleFormSubmit={handleFormSubmit}
            initialValues={initialValue}
          />
        </NewCustomModal>
      </AntdFlex>
    </>
  );
};

export default CourseCatgoriesComponent;
