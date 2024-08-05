import React from "react";

import GenderModalBody from "@/features/Employees/EmployeesSettings/Masters/Genders/components/GenderModalBody";

import { AntdButton, AntdFlex, AntdTooltip, AntdTypography } from "@/core/AntdWrappers";
import { InfoCircleOutlined } from "@/core/AntdIconsWrappers";
import CustomModal from "@/shared/CustomModal";
import { CustomTable } from "@/shared/CustomTable";

import translator from "@/i18n/translator";
import { genderColumns } from "@/features/Employees/EmployeesSettings/Masters/Genders/utils";

import { themeConfig } from "@/ThemeConfig";
import { IGenderProps } from "@/features/Employees/EmployeesSettings/Masters/employee_masters";

const GenderComponent: React.FC<IGenderProps> = ({
  formik,
  isModalOpen,
  toggleModalOpen,
  handleFormSubmit,
  dataSource,
  handleOnCancel,
}) => {
  return (
    <AntdFlex vertical gap="middle" className="flex-1 ovf-y p-1">
      <AntdFlex justify="space-between">
        <AntdFlex gap="small" align="center">
          <AntdTypography.Text className="fs-5 fw-bold">
            {translator("employeeMasters.gender.title")}
          </AntdTypography.Text>
          <AntdTooltip placement="right" title={translator("employeeMasters.gender.tooltip")}>
            <InfoCircleOutlined style={{ color: themeConfig.token.secondaryGrey }} />
          </AntdTooltip>
        </AntdFlex>
        <AntdButton onClick={toggleModalOpen} type="primary">
          {translator("employeeMasters.gender.addGenderButton")}
        </AntdButton>
      </AntdFlex>
      <AntdFlex justify="space-between" className="flex-1 ovf-y">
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
        handleOnCancel={handleOnCancel}
        isPrimaryButtonDisabled={!(formik.isValid && formik.dirty)}
        className="rs-org-modal rs-org-modal-md"
      >
        <GenderModalBody formik={formik} />
      </CustomModal>
    </AntdFlex>
  );
};
export default GenderComponent;
