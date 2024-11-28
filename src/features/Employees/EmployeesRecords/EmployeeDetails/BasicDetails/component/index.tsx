import React, { useContext } from "react";
import { EmployeeDetailsContext } from "../../container";
import { AntdButton, AntdCol, AntdFlex, AntdRow, AntdTypography } from "@/core/AntdWrappers";
import { employeeDetailsForm } from "../../constants";
import NewCustomModal from "@/shared/NewCustomModal";
import translator from "@/i18n/translator";
import { IEmployeeBasicDetailsComponent } from "../../EmployeeDetails";
import EmployeeBasicDetailsModalBody from "./EmployeeBasicDetailsModalBody";

const { Text, Title } = AntdTypography;
const formName = employeeDetailsForm;

const EmployeeBasicDetailsComponent: React.FC<IEmployeeBasicDetailsComponent> = ({
  form,
  handleOnCancel,
  toggleModalOpen,
  isModalOpen,
  handleFormSubmit,
  salutationsDropdown,
  gendersDropdown,
  onValuesChange,
  displayNameOptions,
  isDisplayNameEnabled,
  dropdownOpen,
  toggleDropdown,
  handleInputChange,
  handleDropdownVisibilityChange,
  setDropdownOpen,
  employeeFormFields,
  initialValues,
}) => {
  const employeeBasicDetails = useContext(EmployeeDetailsContext);

  return (
    <AntdFlex vertical className="wp100">
      <AntdFlex align="center" justify="space-between" className="">
        <Title level={5} className="py-1.5 px-0.75">
          Basic Details
        </Title>

        <AntdButton onClick={toggleModalOpen}>Edit</AntdButton>
      </AntdFlex>

      <AntdFlex vertical={true} className="mx-2">
        {/* Salutation, Display Name, Official Email Id */}
        <AntdRow gutter={47}>
          <AntdCol span={8}>
            <Text type="secondary" className="rs-card-label">
              {translator("employee.basicDetails.salutation")}
            </Text>
            <AntdFlex>{employeeBasicDetails?.salutation}</AntdFlex>
          </AntdCol>
          <AntdCol span={8}>
            <Text type="secondary" className="rs-card-label">
              {translator("employee.basicDetails.firstName")}
            </Text>
            <AntdFlex>{employeeBasicDetails?.first_name}</AntdFlex>
          </AntdCol>
          <AntdCol span={8}>
            <Text type="secondary" className="rs-card-label">
              {translator("employee.basicDetails.middleName")}
            </Text>
            <AntdFlex>{employeeBasicDetails?.middle_name}</AntdFlex>
          </AntdCol>
        </AntdRow>

        {/* Last name, display name, Gender */}
        <AntdRow gutter={47} className="my-1">
          <AntdCol span={8}>
            <Text type="secondary" className="rs-card-label">
              {translator("employee.basicDetails.lastName")}
            </Text>
            <AntdFlex>{employeeBasicDetails?.last_name}</AntdFlex>
          </AntdCol>
          <AntdCol span={8}>
            <Text type="secondary" className="rs-card-label">
              {translator("employee.basicDetails.displayName")}
            </Text>
            <AntdFlex>{employeeBasicDetails?.display_name}</AntdFlex>
          </AntdCol>

          <AntdCol span={8}>
            <Text type="secondary" className="rs-card-label">
              {translator("employee.basicDetails.gender")}
            </Text>
            <AntdFlex>{employeeBasicDetails?.gender}</AntdFlex>
          </AntdCol>
        </AntdRow>

        {/* Mobile number */}
        <AntdRow gutter={47} className="my-1">
          <AntdCol span={8}>
            <Text type="secondary" className="rs-card-label">
              {translator("employee.basicDetails.mobNum")}
            </Text>
            <AntdFlex>{employeeBasicDetails?.mobile}</AntdFlex>
          </AntdCol>

          <AntdCol span={8}>
            <Text type="secondary" className="rs-card-label">
              {translator("employee.basicDetails.altMobNum")}
            </Text>
            <AntdFlex>{employeeBasicDetails?.alternate_mobile}</AntdFlex>
          </AntdCol>
          <AntdCol span={8}>
            <Text type="secondary" className="rs-card-label">
              {translator("employee.basicDetails.personalEmail")}
            </Text>
            <AntdFlex>{employeeBasicDetails?.personal_email}</AntdFlex>
          </AntdCol>
        </AntdRow>

        <AntdRow gutter={47} className="my-1">
          <AntdCol span={8}>
            <Text type="secondary" className="rs-card-label">
              {translator("employee.basicDetails.officialEmail")}
            </Text>
            <AntdFlex>{employeeBasicDetails?.official_email}</AntdFlex>
          </AntdCol>
        </AntdRow>
      </AntdFlex>

      {isModalOpen && (
        <NewCustomModal
          form={form}
          formName={formName}
          title={translator("employee.basicDetails.editBasicDetails")}
          isOpen={isModalOpen}
          closable={false}
          footer={null}
          primaryButtonText={translator("employee.basicDetails.update")}
          cancelText={translator("courseMaster.cancelButton")}
          handleOnCancel={handleOnCancel}
          className="rs-org-modal rs-org-modal-md scrollable-modal"
          centered={true}
        >
          <EmployeeBasicDetailsModalBody
            formName={formName}
            form={form}
            handleFormSubmit={handleFormSubmit}
            initialValues={initialValues}
            salutationsDropdown={salutationsDropdown}
            gendersDropdown={gendersDropdown}
            isDisplayNameEnabled={isDisplayNameEnabled}
            displayNameOptions={displayNameOptions}
            handleInputChange={handleInputChange}
            dropdownOpen={dropdownOpen}
            toggleDropdown={toggleDropdown}
            handleDropdownVisibilityChange={handleDropdownVisibilityChange}
            setDropdownOpen={setDropdownOpen}
            onValuesChange={onValuesChange}
            employeeFormFields={employeeFormFields}
          />
        </NewCustomModal>
      )}
    </AntdFlex>
  );
};

export default EmployeeBasicDetailsComponent;
