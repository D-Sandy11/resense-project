import { AntdButton, AntdFlex, AntdTypography } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import React from "react";
import { ISalutationsComponent } from "@/features/Employees/EmployeesSettings/Masters/Salutations/Salutations";
import { CustomTable } from "@/shared/CustomTable";
import { salutationsColumns } from "@/features/Employees/EmployeesSettings/Masters/Salutations/utils";
import { CREATE_SALUTATIONS } from "@/features/Employees/EmployeesSettings/Masters/Salutations/constants";
import NewCustomModal from "@/shared/NewCustomModal";
import SalutationsModalBody from "./SalutationsModalBody";

const { Text } = AntdTypography;
const formName = CREATE_SALUTATIONS;

const SalutationsComponent: React.FC<ISalutationsComponent> = ({
  toggleModalOpen,
  isModalOpen,
  form,
  handleOnCancel,
  handleFormSubmit,
  removeField,
  addNewField,
}) => {
  return (
    <AntdFlex vertical gap="middle" className="flex-1 ovf-y p-1">
      <AntdFlex justify="space-between">
        {/* Salutations Title */}
        <AntdFlex gap="small" align="center">
          <Text className="fs-5 fw-bold">{translator("employeeMasters.salutations.title")}</Text>
        </AntdFlex>

        <AntdFlex gap="small" align="center">
          {/* Import button */}
          <AntdButton disabled>{translator("employeeMasters.salutations.import")}</AntdButton>

          {/* Add New Salutation */}
          <AntdButton onClick={toggleModalOpen} type="primary">
            {translator("employeeMasters.salutations.addNewSalutation")}
          </AntdButton>
        </AntdFlex>
      </AntdFlex>

      <AntdFlex justify="space-between" className="flex-1 ovf-y">
        <CustomTable dataSource={[]} columns={salutationsColumns()} isPagination={false} className="wp100" />
      </AntdFlex>

      {isModalOpen && (
        <NewCustomModal
          form={form}
          formName={formName}
          isOpen={isModalOpen}
          closable={false}
          footer={null}
          title={translator("employeeMasters.salutations.create")}
          primaryButtonText={translator("courseMaster.createButton")}
          cancelText={translator("courseMaster.cancelButton")}
          handleOnCancel={handleOnCancel}
          className="rs-org-modal rs-org-modal-md scrollable-modal"
          centered={true}
        >
          <SalutationsModalBody
            removeField={removeField}
            addNewField={addNewField}
            form={form}
            formName={formName}
            title={translator("employeeMasters.salutations.create")}
            handleFormSubmit={handleFormSubmit}
            // handleFormSubmit={handleFormSubmit}
          />
          {/* hell yeah */}
        </NewCustomModal>
      )}
    </AntdFlex>
  );
};

export default SalutationsComponent;
