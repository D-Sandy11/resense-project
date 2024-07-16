import React from "react";

import FacultyOfStudyModalBody from "@/features/Settings/AcademicMasters/FacultyOfStudy/components/FacultyOfStudyModalBody";

import CustomModal from "@/shared/CustomModal";
import { CustomTable } from "@/shared/CustomTable";
import { AntdButton, AntdFlex, AntdTypography } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";

import facultyColumns from "@/features/Settings/AcademicMasters/FacultyOfStudy/utils";

import { IFacultyOfStudyComponent } from "@/features/Settings/AcademicMasters/FacultyOfStudy/faculty";

const FacultyOfStudyComponent: React.FC<IFacultyOfStudyComponent> = ({
  isModalOpen,
  handleCreateFacultyClick,
  formik,
  handleOnCancel,
  facultyOfStudyList,
  isLoading,
  subFacultyOptions,
}) => {
  return (
    <AntdFlex className="flex-1 ovf-y px-0.75 py-1.5">
      <AntdFlex vertical className="flex-1 ovf-y px-0.5">
        <AntdTypography.Title level={4}>
          {translator("settings.academicMasters.facultyOfStudy.title")}
        </AntdTypography.Title>
        <AntdFlex justify="end" style={{ marginBottom: "16px" }}>
          <AntdButton type="primary" onClick={handleCreateFacultyClick}>
            {translator("settings.academicMasters.facultyOfStudy.createTitle")}
          </AntdButton>
        </AntdFlex>
        <AntdFlex className="flex-1 ovf-y">
          <CustomTable
            isLoading={isLoading}
            isPagination={false}
            dataSource={facultyOfStudyList || []}
            columns={facultyColumns()}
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
    </AntdFlex>
  );
};

export default FacultyOfStudyComponent;
