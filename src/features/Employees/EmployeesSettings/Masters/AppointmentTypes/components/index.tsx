import React from "react";

import AppointmentModalBody from "@/features/Employees/EmployeesSettings/Masters/AppointmentTypes/components/AppointmentModalBody";

import { AntdButton, AntdFlex, AntdTypography } from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";
import CustomModal from "@/shared/CustomModal";
import translator from "@/i18n/translator";

import { appointmentColumn } from "@/features/Employees/EmployeesSettings/Masters/AppointmentTypes/utils";

import { IAppointmentProps } from "@/features/Employees/EmployeesSettings/Masters/employee_masters";

const AppointmentTypesComponent: React.FC<IAppointmentProps> = ({
  formik,
  isModalOpen,
  dataSource,
  isLoading,
  toggleModalOpen,
  handleFormSubmit,
  handleOnCancel,
}) => {
  return (
    <AntdFlex vertical gap="middle">
      <AntdFlex justify="space-between">
        <AntdFlex gap="small">
          <AntdTypography.Title level={4}>{translator("employeeMasters.appointments.title")}</AntdTypography.Title>
        </AntdFlex>
        <AntdButton onClick={toggleModalOpen} type="primary">
          {translator("employeeMasters.appointments.addAppointmentsButton")}
        </AntdButton>
      </AntdFlex>
      <AntdFlex>
        <CustomTable
          isLoading={isLoading}
          dataSource={dataSource}
          columns={appointmentColumn()}
          isPagination={false}
          className="wp100"
        />
      </AntdFlex>
      <CustomModal
        title={translator("employeeMasters.appointments.createTitle")}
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
        <AppointmentModalBody formik={formik} />
      </CustomModal>
    </AntdFlex>
  );
};
export default AppointmentTypesComponent;
