import React from "react";

import AccessJoiningInformationModalBody from "@/features/Employees/EmployeesRecords/components/AccessJoiningInformationModalBody";
import AccessEmployeeInformationModalBody from "@/features/Employees/EmployeesRecords/components/AccessEmployeeInformationModalBody";

import CustomModal from "@/shared/CustomModal";
import { AntdButton, AntdFlex } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";

import { IAccessRecordComponent } from "@/features/Employees/EmployeesRecords/employeeRecord";

const AccessRecordComponent: React.FC<IAccessRecordComponent> = ({
  orgType,
  item,
  isCreateModalOpen,
  toggleCreateModal,
  isStep1,
  handleSelectedStep,
  employeesFormFields,
  handleOnCancel,
}) => {
  return (
    <AntdFlex>
      <AntdButton type="link" onClick={toggleCreateModal}>
        {translator("employee.employeeRecord.accessRecordText")}
      </AntdButton>

      {isCreateModalOpen && (
        <CustomModal
          className="full-screen-modal"
          title={translator("employee.employeeRecord.modal.accessRecordTitle")}
          isOpen={isCreateModalOpen}
          footer={null}
          closable={false}
          primaryButtonText={translator("employee.employeeRecord.modal.nextButton")}
          cancelText={translator("employee.employeeRecord.modal.cancelButton")}
          handlePrimaryButtonClick={handleSelectedStep}
          handleOnCancel={handleOnCancel}
          isPrimaryButtonDisabled={!isStep1}
        >
          {isStep1 ? (
            <AccessEmployeeInformationModalBody item={item} employeesFormFields={employeesFormFields ?? {}} />
          ) : (
            <AccessJoiningInformationModalBody
              orgType={orgType}
              item={item}
              handleSelectedStep={handleSelectedStep}
              employeesFormFields={employeesFormFields ?? {}}
            />
          )}
        </CustomModal>
      )}
    </AntdFlex>
  );
};

export default AccessRecordComponent;
