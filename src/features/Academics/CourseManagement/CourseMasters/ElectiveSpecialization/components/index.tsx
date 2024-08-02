import React from "react";

import ElectiveSpecializationModalBody from "@/features/Academics/CourseManagement/CourseMasters/ElectiveSpecialization/components/ElectiveSpecializationModalBody";

import { AntdButton, AntdCol, AntdFlex, AntdRow, AntdSelect, Typography } from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";
import NewCustomModal from "@/shared/NewCustomModal";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import { ImportOutlined, DiffOutlined, DownloadOutlined } from "@/core/AntdIconsWrappers";
import translator from "@/i18n/translator";

import {
  electiveSpecializationColumns,
  initialValue,
} from "@/features/Academics/CourseManagement/CourseMasters/ElectiveSpecialization/utils";

import {
  IElectiveSpecializationComponentProps,
  ISubFaculty,
} from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";
import { CREATE_FORM } from "@/features/Academics/CourseManagement/CourseMasters/ElectiveSpecialization/constant";

const formName = CREATE_FORM;
const { Text } = Typography;

const ElectiveSpecializationComponent: React.FC<IElectiveSpecializationComponentProps> = ({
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
      <AntdFlex vertical gap="large" className="fflex-1 ovf-y p-1">
        <AntdFlex justify="space-between" align="center">
          <Text className="fs-5 fw-bold">{translator("courseMaster.elective_specialization.title")}</Text>
          <AntdButton onClick={toggleModalOpen} type="primary">
            {translator("courseMaster.elective_specialization.addButton")}
          </AntdButton>
        </AntdFlex>

        <AntdRow gutter={16}>
          <AntdCol span={6}>
            <CustomAsteriskMark value={translator("courseMaster.elective_specialization.sub_faculty")} />
            <AntdSelect
              placeholder={translator("courseMaster.elective_specialization.selectSubFaculty")}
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
          <CustomTable
            dataSource={dataSource}
            columns={electiveSpecializationColumns()}
            isPagination={false}
            className="wp100"
          />
        </AntdFlex>

        <NewCustomModal
          form={form}
          formName={formName}
          title={translator("courseMaster.elective_specialization.createTitle")}
          isOpen={isModalOpen}
          closable={false}
          footer={null}
          primaryButtonText={translator("courseMaster.createButton")}
          cancelText={translator("courseMaster.cancelButton")}
          handleOnCancel={handleOnCancel}
          className="rs-org-modal rs-org-modal-md"
        >
          <ElectiveSpecializationModalBody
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

export default ElectiveSpecializationComponent;
