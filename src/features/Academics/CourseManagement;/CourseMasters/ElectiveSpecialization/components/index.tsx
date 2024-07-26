import React from "react";
import { Row, Col, FormInstance } from "antd";
import { AntdButton, AntdFlex, AntdSelect, AntdTypography } from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";
import translator from "@/i18n/translator";
import { electiveSpecializationColumns, initialValue } from "../utils";
import { ICourseCategoryData, ISubFaculty } from "../../course_master";
import NewCustomModal from "@/shared/NewCustomModal";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";
import ElectiveSpecializationModalBody from "./ElectiveSpecializationModalBody";

interface CourseCatgoriesComponentProps {
  form: FormInstance;
  isModalOpen: boolean;
  sub_faculties: ISubFaculty[];
  dataSource: ICourseCategoryData[];
  toggleModalOpen: () => void;
  handleFormSubmit: () => void;
  handleOnCancel: () => void;
  handleSubfacultyChange: (value: string, option: ISubFaculty) => void;
  selectedSubFacultyLabel: string;
  selectedSubFacultyValue: string;
}

const CourseCatgoriesComponent: React.FC<CourseCatgoriesComponentProps> = ({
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
}) => {
  const formName = "electiveSpecialization";
  return (
    <>
      <AntdFlex vertical gap="large" className="flex-1 ovf-y px-1 py-1.5">
        <AntdFlex justify="space-between">
          <AntdTypography.Title level={4}>
            {translator("courseMaster.elective_specialization.title")}
          </AntdTypography.Title>
          <AntdButton onClick={toggleModalOpen} type="primary">
            {translator("courseMaster.elective_specialization.addButton")}
          </AntdButton>
        </AntdFlex>

        <Row gutter={16}>
          <Col span={6}>
            <CustomAsteriskMark value={translator("courseMaster.elective_specialization.sub_faculty")} />
            <AntdSelect
              placeholder={translator("courseMaster.elective_specialization.selectSubFaculty")}
              onChange={(value, option) => handleSubfacultyChange(value, option as ISubFaculty)}
              options={sub_faculties.map((unit) => ({
                value: unit.value,
                label: unit.label,
              }))}
              className="wp100"
              value={selectedSubFacultyLabel}
            />
          </Col>
        </Row>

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
          title={translator("courseMaster.elective_specialization.addButton")}
          isOpen={isModalOpen}
          closable={false}
          footer={null}
          width={700}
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

export default CourseCatgoriesComponent;
