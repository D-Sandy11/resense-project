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
    <AntdFlex vertical gap={16} className="flex-1 ovf-y">
      <AntdFlex justify="space-between" className="rs-sub-page-head">
        <Title level={5} className="fw-bold">
          {translator("settings.educationalUnit.title")}
        </Title>
        <AntdFlex>
          <AntdButton type="primary" onClick={handleCreateClick}>
            {translator("settings.educationalUnit.createButtonTitle")}
          </AntdButton>
        </AntdFlex>
      </AntdFlex>
      <AntdFlex className="rs-page-content flex-1 ovf-y flex-column">
        <AntdFlex className="flex-1 ovf-y">
          <AntdFlex className="flex-column p-rel flex-1 ovf-y">
            <CustomTable
              className="table-bordered"
              isLoading={isLoading}
              isPagination={false}
              dataSource={educationalUnitList}
              columns={columns()}
            />
          </AntdFlex>
        </AntdFlex>
      </AntdFlex>

      <CustomModal
        title={translator("settings.educationalUnit.modalTitle.create")}
        isOpen={isModalOpen}
        footer={null}
        closable={false}
        primaryButtonText={translator("settings.educationalUnit.modal.createButton")}
        cancelText={translator("settings.educationalUnit.modal.cancelButton")}
        handlePrimaryButtonClick={formik.handleSubmit}
        isPrimaryButtonDisabled={!(formik.isValid && formik.dirty)}
        handleOnCancel={handleOnCancel}
        className="rs-org-modal rs-org-modal-md"
      >
        <EducationalUnitModalBody formik={formik} />
      </CustomModal>
    </AntdFlex>
  );
};

export default EducationalUnitComponent;
