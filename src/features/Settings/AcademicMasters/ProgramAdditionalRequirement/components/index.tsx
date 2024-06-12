import React from "react";

import AdditionalProgramModalBody from "@/features/Settings/AcademicMasters/ProgramAdditionalRequirement/components/AdditionalProgramModalBody";

import { AntdButton, AntdCard, AntdFlex, Typography } from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";
import translator from "@/i18n/translator";
import CustomModal from "@/shared/CustomModal";

import { columns } from "@/features/Settings/AcademicMasters/ProgramAdditionalRequirement/utils";

import { IProgramAdditionalRequirementComponent } from "@/features/Settings/AcademicMasters/ProgramAdditionalRequirement/requirement";

const { Title } = Typography;

const ProgramAdditonalRequirementComponent: React.FC<IProgramAdditionalRequirementComponent> = ({
  formik,
  isModalOpen,
  handleCreateClick,
  handleOnCancel,
  additionalProgramList,
  isLoading,
}) => {
  return (
    <AntdCard>
      <AntdFlex vertical>
        <Title level={5}>{translator("settings.academicMasters.additionalPrograms.title")}</Title>
        <AntdFlex justify="end" style={{ marginBottom: "16px" }}>
          <AntdButton type="primary" onClick={handleCreateClick}>
            {translator("settings.academicMasters.additionalPrograms.createTitle")}
          </AntdButton>
        </AntdFlex>
        <AntdFlex>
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
    </AntdCard>
  );
};

export default ProgramAdditonalRequirementComponent;
