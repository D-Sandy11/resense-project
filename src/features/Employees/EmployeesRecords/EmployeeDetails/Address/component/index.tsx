import React from "react";

import { AntdButton, AntdFlex, AntdTypography } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import { IEmployeeDetailsAddressComponent } from "../Address";
import NewCustomModal from "@/shared/NewCustomModal";
import { addressesForm } from "../constants";
import EmployeeAddressModalBody from "./EmployeeAddressModalBody";

const { Title } = AntdTypography;

const formName = addressesForm;

const EmployeeDetailsAddressComponent: React.FC<IEmployeeDetailsAddressComponent> = ({
  form,
  isModalOpen,
  toggleModalOpen,
  handleOnCancel,
  countryDataDropdownData,
  permanentStatesDropdownData,
  presentStatesDropdownData,
  // handleFormSubmit,
  // initialValues,
}) => {
  return (
    <AntdFlex vertical className="wp100">
      <AntdFlex align="center" justify="space-between" className="">
        <Title level={5} className="py-1.5 px-0.75">
          {translator("employee.address.addressTab")}
        </Title>

        <AntdButton onClick={toggleModalOpen}>Edit</AntdButton>
      </AntdFlex>

      {isModalOpen && (
        <NewCustomModal
          form={form}
          formName={formName}
          title={"Create Addresses"}
          isOpen={isModalOpen}
          closable={false}
          footer={null}
          primaryButtonText={translator("employee.personalDetails.update")}
          cancelText={translator("courseMaster.cancelButton")}
          handleOnCancel={handleOnCancel}
          className="rs-org-modal rs-org-modal-md scrollable-modal"
          centered={true}
        >
          <EmployeeAddressModalBody
            formName={formName}
            form={form}
            isModalOpen={isModalOpen}
            toggleModalOpen={toggleModalOpen}
            countryDataDropdownData={countryDataDropdownData}
            permanentStatesDropdownData={permanentStatesDropdownData}
            presentStatesDropdownData={presentStatesDropdownData}
            // handleFormSubmit={}
          />
        </NewCustomModal>
      )}
    </AntdFlex>
  );
};

export default EmployeeDetailsAddressComponent;
