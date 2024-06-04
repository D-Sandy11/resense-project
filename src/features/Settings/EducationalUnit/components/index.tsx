import React from "react";

import EducationalUnitModalBody from "@/features/Settings/EducationalUnit/components/EducationalUnitModalBody";

import CustomModal from "@/shared/CustomModal";
import { CustomTable } from "@/shared/CustomTable";
import translator from "@/i18n/translator";
import { AntdButton, AntdFlex, Typography } from "@/core/AntdWrappers";

import { columns } from "@/features/Settings/EducationalUnit/utils";

import { IEducationalUnitComponent } from "@/features/Settings/EducationalUnit/educational";

const { Title } = Typography;

const EducationalUnitComponent: React.FC<IEducationalUnitComponent> = ({
  formik,
  isModalOpen,
  handleCreateClick,
  handleOnCancel,
  educationalUnitList,
  isLoading,
}) => {
  return (
    <AntdFlex vertical gap="middle">
      <AntdFlex justify="space-between">
        <AntdFlex gap="small">
          <Title level={4}>{translator("settings.educationalUnit.title")}</Title>
        </AntdFlex>
        <AntdButton type="primary" onClick={handleCreateClick}>
          {translator("settings.educationalUnit.createButtonTitle")}
        </AntdButton>
      </AntdFlex>

      <AntdFlex>
        <CustomTable isLoading={isLoading} isPagination={false} dataSource={educationalUnitList} columns={columns()} />
      </AntdFlex>

      <CustomModal
        title={translator("settings.educationalUnit.modalTitle.create")}
        isOpen={isModalOpen}
        footer={null}
        width={600}
        closable={false}
        primaryButtonText={translator("settings.educationalUnit.modal.createButton")}
        cancelText={translator("settings.educationalUnit.modal.cancelButton")}
        handlePrimaryButtonClick={formik.handleSubmit}
        isPrimaryButtonDisabled={!(formik.isValid && formik.dirty)}
        handleOnCancel={handleOnCancel}
      >
        <EducationalUnitModalBody formik={formik} />
      </CustomModal>
    </AntdFlex>
  );
};

export default EducationalUnitComponent;
