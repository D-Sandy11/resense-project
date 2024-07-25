import React from "react";

import AdditionalProgramModalBody from "@/features/Settings/AcademicMasters/ProgramAdditionalRequirement/components/AdditionalProgramModalBody";

import { AntdButton, AntdFlex, Typography } from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";
import translator from "@/i18n/translator";
import CustomModal from "@/shared/CustomModal";

import { columns } from "@/features/Settings/AcademicMasters/ProgramAdditionalRequirement/utils";

import { IProgramAdditionalRequirementComponent } from "@/features/Settings/AcademicMasters/ProgramAdditionalRequirement/requirement";

const { Text } = Typography;

const ProgramAdditonalRequirementComponent: React.FC<IProgramAdditionalRequirementComponent> = ({
  formik,
  isModalOpen,
  handleCreateClick,
  handleOnCancel,
  additionalProgramList,
  isLoading,
}) => {
  return (
    <AntdFlex vertical className="flex-1 ovf-y p-1" gap="middle">
      <AntdFlex justify="space-between" align="center">
        <Text className="fs-5 fw-bold">{translator("settings.academicMasters.additionalPrograms.title")}</Text>
        <AntdButton type="primary" onClick={handleCreateClick}>
          {translator("settings.academicMasters.additionalPrograms.createTitle")}
        </AntdButton>
      </AntdFlex>
      <AntdFlex className="flex-1 ovf-y">
        <CustomTable
          isLoading={isLoading}
          isPagination={false}
          dataSource={additionalProgramList}
          columns={columns()}
        />
      </AntdFlex>

      <CustomModal
        title={translator("settings.academicMasters.additionalPrograms.createTitle")}
        isOpen={isModalOpen}
        className="rs-org-modal rs-org-modal-md"
        footer={null}
        closable={false}
        primaryButtonText={translator("settings.academicMasters.createButton")}
        cancelText={translator("settings.academicMasters.cancel")}
        handlePrimaryButtonClick={formik.handleSubmit}
        isPrimaryButtonDisabled={!(formik.isValid && formik.dirty)}
        handleOnCancel={handleOnCancel}
      >
        <AdditionalProgramModalBody formik={formik} />
      </CustomModal>
    </AntdFlex>
  );
};

export default ProgramAdditonalRequirementComponent;
