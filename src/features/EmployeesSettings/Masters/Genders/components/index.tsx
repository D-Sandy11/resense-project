import React from "react";

import GenderModalBody from "@/features/EmployeesSettings/Masters/Genders/components/GenderModalBody";

import { AntdButton, AntdFlex, AntdTypography } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import CustomModal from "@/shared/CustomModal";
import { CustomTable } from "@/shared/CustomTable";

import { genderColumns } from "@/features/EmployeesSettings/Masters/Genders/utils";

import { IGenderProps } from "@/features/EmployeesSettings/Masters/employee_masters";

const GenderComponent: React.FC<IGenderProps> = ({
  formik,
  isModalOpen,
  toggleModalOpen,
  handleFormSubmit,
  dataSource,
}) => {
  console.log(dataSource);
  return (
    <AntdFlex vertical gap="middle">
      <AntdFlex justify="space-between" style={{ marginTop: 10 }}>
        <AntdFlex gap="small">
          <AntdTypography.Title level={4}> {translator("employeeMasters.gender.title")}</AntdTypography.Title>
        </AntdFlex>
        <AntdButton onClick={toggleModalOpen} type="primary">
          {translator("employeeMasters.gender.addGenderButton")}
        </AntdButton>
      </AntdFlex>
      <AntdFlex justify="space-between">
        <CustomTable dataSource={dataSource} columns={genderColumns()} isPagination={false} className="wp100" />
      </AntdFlex>

      <CustomModal
        title={translator("employeeMasters.gender.createTitle")}
        isOpen={isModalOpen}
        closable={false}
        footer={null}
        width={700}
        primaryButtonText={translator("employeeMasters.createButton")}
        cancelText={translator("employeeMasters.cancelButton")}
        handlePrimaryButtonClick={handleFormSubmit}
        handleOnCancel={toggleModalOpen}
        isPrimaryButtonDisabled={!(formik.isValid && formik.dirty)}
      >
        <GenderModalBody formik={formik} />
      </CustomModal>
    </AntdFlex>
  );
};
export default GenderComponent;
