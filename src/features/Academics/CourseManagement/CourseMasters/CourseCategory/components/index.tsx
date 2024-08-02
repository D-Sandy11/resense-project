import React from "react";

import CourseCategoryModalBody from "@/features/Academics/CourseManagement/CourseMasters/CourseCategory/components/CourseCategoryModelBody";

import { AntdButton, AntdCol, AntdFlex, AntdRow, AntdSelect, Typography } from "@/core/AntdWrappers";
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
const { Text } = Typography;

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
      <AntdFlex vertical gap="middle" className="flex-1 ovf-y p-1">
        <AntdFlex justify="space-between" align="center">
          <Text className="fs-5 fw-bold">{translator("courseMaster.category.title")}</Text>
          <AntdButton onClick={toggleModalOpen} type="primary">
            {translator("courseMaster.category.addButton")}
          </AntdButton>
        </AntdFlex>

        <AntdRow gutter={16}>
          <AntdCol span={6}>
            <CustomAsteriskMark value={translator("courseMaster.category.sub_faculty")} />
            <AntdSelect
              placeholder={translator("courseMaster.category.selectSubFaculty")}
              //TODO Saniya: do this later Onchange
              onChange={(value, option) => handleSubfacultyChange(value, option as ISubFaculty)}
              options={sub_faculties}
              className="wp100"
              value={selectedSubFacultyLabel}
            />
          </AntdCol>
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
