import React from "react";

import FacultyOfStudyModalBody from "@/features/Settings/AcademicMasters/FacultyOfStudy/components/FacultyOfStudyModalBody";

import CustomModal from "@/shared/CustomModal";
import { CustomTable } from "@/shared/CustomTable";
import { AntdButton, AntdFlex, Typography } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";

import facultyColumns from "@/features/Settings/AcademicMasters/FacultyOfStudy/utils";

import { IFacultyOfStudyComponent } from "@/features/Settings/AcademicMasters/FacultyOfStudy/faculty";

const { Text } = Typography;

const FacultyOfStudyComponent: React.FC<IFacultyOfStudyComponent> = ({
  isModalOpen,
  handleCreateFacultyClick,
  formik,
  handleOnCancel,
  facultyOfStudyList,
  isLoading,
  subFacultyOptions,
  systemConstantsData,
}) => {
  return (
    <AntdFlex vertical className="flex-1 ovf-y p-1" gap="middle">
      <AntdFlex justify="space-between" align="center">
        <Text className="fs-5 fw-bold">{translator("settings.academicMasters.facultyOfStudy.title")}</Text>
        <AntdButton type="primary" onClick={handleCreateFacultyClick}>
          {translator("settings.academicMasters.facultyOfStudy.createTitle")}
        </AntdButton>
      </AntdFlex>
      <AntdFlex className="flex-1 ovf-y">
        <CustomTable
          isLoading={isLoading}
          isPagination={false}
          dataSource={facultyOfStudyList || []}
          columns={facultyColumns(systemConstantsData)}
        />
      </AntdFlex>

      <CustomModal
        title={translator("settings.academicMasters.facultyOfStudy.createTitle")}
        isOpen={isModalOpen}
        footer={null}
        className="rs-org-modal rs-org-modal-md"
        closable={false}
        primaryButtonText={translator("settings.academicMasters.createButton")}
        cancelText={translator("settings.academicMasters.cancel")}
        handlePrimaryButtonClick={formik.handleSubmit}
        handleOnCancel={handleOnCancel}
        isPrimaryButtonDisabled={!(formik.isValid && formik.dirty)}
      >
        <FacultyOfStudyModalBody formik={formik} subFacultyOptions={subFacultyOptions} />
      </CustomModal>
    </AntdFlex>
  );
};

export default FacultyOfStudyComponent;
