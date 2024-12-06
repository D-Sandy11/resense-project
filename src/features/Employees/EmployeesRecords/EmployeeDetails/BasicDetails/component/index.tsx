import React, { useContext } from "react";
import { EmployeeDetailsContext } from "../../container";
import { AntdButton, AntdCol, AntdFlex, AntdRow, AntdTypography } from "@/core/AntdWrappers";
import { employeeDetailsForm } from "../../constants";
import NewCustomModal from "@/shared/NewCustomModal";
import translator from "@/i18n/translator";
import { IEmployeeBasicDetailsComponent } from "../../EmployeeDetails";
import EmployeeBasicDetailsModalBody from "./EmployeeBasicDetailsModalBody";
import { LOCK_ICON, NOT_VERIFIED_ICON, UNLOCK_ICON, VERIFIED_ICON } from "@/assets/component-icons";

const { Text } = AntdTypography;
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
  handleToggleVerifiedButton,
  handleToggleLockButton,
}) => {
  const employeeBasicDetails = useContext(EmployeeDetailsContext);

  return (
    <AntdFlex vertical className="wp100">
      <AntdFlex align="center" justify="space-between" className="">
        <Text className="py-1 px-0.75 fs-6 fw-bold mb-0">{translator("employeeMenu.basicDetails")}</Text>

        <AntdButton onClick={toggleModalOpen}>Edit</AntdButton>
      </AntdFlex>

      <AntdFlex vertical={true} className="mx-2">
        <AntdRow gutter={47}>
          {/* Salutation */}
          <AntdCol span={8}>
            <Text type="secondary" className="fs-3 rs-card-label">
              {translator("employee.basicDetails.salutation")}
            </Text>
            <AntdFlex className="fs-3">
              {employeeBasicDetails?.salutation ? employeeBasicDetails?.salutation : "-"}
            </AntdFlex>
          </AntdCol>

          {/* First Name */}
          <AntdCol span={8}>
            <AntdFlex gap={4} className="my-0.5">
              {/* first name with tick */}
              <Text type="secondary" className="fs-3 rs-card-label">
                {translator("employee.basicDetails.firstName")}
              </Text>

              {/* Tick - untick */}
              <AntdButton
                onClick={() =>
                  handleToggleVerifiedButton(
                    "first_name_approved",
                    !employeeBasicDetails?.approvals_hash?.first_name_approved,
                  )
                }
                type="text"
                className="p-0"
              >
                {employeeBasicDetails?.approvals_hash?.first_name_approved ? <VERIFIED_ICON /> : <NOT_VERIFIED_ICON />}
              </AntdButton>

              <AntdButton
                onClick={() =>
                  handleToggleLockButton("first_name_freezed", !employeeBasicDetails?.freeze_hash?.first_name_freezed)
                }
                type="text"
                className="p-0"
              >
                {employeeBasicDetails?.freeze_hash?.first_name_freezed ? <LOCK_ICON /> : <UNLOCK_ICON />}
              </AntdButton>
            </AntdFlex>
            <AntdFlex className="fs-3">
              {employeeBasicDetails?.first_name ? employeeBasicDetails?.first_name : "-"}
            </AntdFlex>
          </AntdCol>

          <AntdCol span={8}>
            <AntdFlex gap={4} className="my-0.5">
              {/* middle name with tick */}
              <Text type="secondary" className="fs-3 rs-card-label">
                {translator("employee.basicDetails.middleName")}
              </Text>

              <AntdButton
                onClick={() =>
                  handleToggleVerifiedButton(
                    "middle_name_approved",
                    !employeeBasicDetails?.approvals_hash?.middle_name_approved,
                  )
                }
                type="text"
                className="p-0"
              >
                {employeeBasicDetails?.approvals_hash?.middle_name_approved ? <VERIFIED_ICON /> : <NOT_VERIFIED_ICON />}
              </AntdButton>

              {/* lock icon */}
              <AntdButton
                onClick={() =>
                  handleToggleLockButton("middle_name_freezed", !employeeBasicDetails?.freeze_hash?.middle_name_freezed)
                }
                type="text"
                className="p-0"
              >
                {employeeBasicDetails?.freeze_hash?.middle_name_freezed ? <LOCK_ICON /> : <UNLOCK_ICON />}
              </AntdButton>
            </AntdFlex>
            <AntdFlex className="fs-3">
              {employeeBasicDetails?.middle_name ? employeeBasicDetails?.middle_name : "-"}
            </AntdFlex>
          </AntdCol>
        </AntdRow>

        {/* Last name, display name, Gender */}
        <AntdRow gutter={47} className="my-1">
          <AntdCol span={8}>
            <AntdFlex gap={4} className="my-0.5">
              {/* Last name with tick */}
              <Text type="secondary" className="fs-3 rs-card-label">
                {translator("employee.basicDetails.lastName")}
              </Text>

              <AntdButton
                onClick={() =>
                  handleToggleVerifiedButton(
                    "last_name_approved",
                    !employeeBasicDetails?.approvals_hash?.last_name_approved,
                  )
                }
                type="text"
                className="p-0"
              >
                {employeeBasicDetails?.approvals_hash?.last_name_approved ? <VERIFIED_ICON /> : <NOT_VERIFIED_ICON />}
              </AntdButton>

              {/* lock icon */}
              <AntdButton
                onClick={() =>
                  handleToggleLockButton("last_name_freezed", !employeeBasicDetails?.freeze_hash?.last_name_freezed)
                }
                type="text"
                className="p-0"
              >
                {employeeBasicDetails?.freeze_hash?.last_name_freezed ? <LOCK_ICON /> : <UNLOCK_ICON />}
              </AntdButton>
            </AntdFlex>
            <AntdFlex className="fs-3">
              {employeeBasicDetails?.last_name ? employeeBasicDetails?.last_name : "-"}
            </AntdFlex>
          </AntdCol>

          {/* Display name with tick */}
          <AntdCol span={8}>
            <AntdFlex>
              <Text type="secondary" className="fs-3 rs-card-label">
                {translator("employee.basicDetails.displayName")}
              </Text>

              <AntdButton
                onClick={() =>
                  handleToggleVerifiedButton(
                    "display_name_approved",
                    !employeeBasicDetails?.approvals_hash?.display_name_approved,
                  )
                }
                type="text"
                className="p-0"
              >
                {employeeBasicDetails?.approvals_hash?.display_name_approved ? (
                  <VERIFIED_ICON />
                ) : (
                  <NOT_VERIFIED_ICON />
                )}
              </AntdButton>

              {/* lock icon */}
              <AntdButton
                onClick={() =>
                  handleToggleLockButton(
                    "display_name_freezed",
                    !employeeBasicDetails?.freeze_hash?.display_name_freezed,
                  )
                }
                type="text"
                className="p-0"
              >
                {employeeBasicDetails?.freeze_hash?.display_name_freezed ? <LOCK_ICON /> : <UNLOCK_ICON />}
              </AntdButton>
            </AntdFlex>
            <AntdFlex className="fs-3">
              {employeeBasicDetails?.display_name ? employeeBasicDetails?.display_name : "-"}
            </AntdFlex>
          </AntdCol>

          <AntdCol span={8}>
            <AntdFlex>
              <Text type="secondary" className="fs-3 rs-card-label">
                {translator("employee.basicDetails.gender")}
              </Text>

              <AntdButton
                onClick={() =>
                  handleToggleVerifiedButton("gender_approved", !employeeBasicDetails?.approvals_hash?.gender_approved)
                }
                type="text"
                className="p-0"
              >
                {employeeBasicDetails?.approvals_hash?.gender_approved ? <VERIFIED_ICON /> : <NOT_VERIFIED_ICON />}
              </AntdButton>

              {/* lock icon */}
              <AntdButton
                onClick={() =>
                  handleToggleLockButton("gender_freezed", !employeeBasicDetails?.freeze_hash?.gender_freezed)
                }
                type="text"
                className="p-0"
              >
                {employeeBasicDetails?.freeze_hash?.gender_freezed ? <LOCK_ICON /> : <UNLOCK_ICON />}
              </AntdButton>
            </AntdFlex>
            <AntdFlex className="fs-3">{employeeBasicDetails?.gender ? employeeBasicDetails?.gender : "-"}</AntdFlex>
          </AntdCol>
        </AntdRow>

        {/* Mobile number */}
        <AntdRow gutter={47} className="my-1">
          <AntdCol span={8}>
            <Text type="secondary" className="fs-3 rs-card-label">
              {translator("employee.basicDetails.mobNum")}
            </Text>
            <AntdFlex className="fs-3">{employeeBasicDetails?.mobile ? employeeBasicDetails?.mobile : "-"}</AntdFlex>
          </AntdCol>

          <AntdCol span={8}>
            <Text type="secondary" className="fs-3 rs-card-label">
              {translator("employee.basicDetails.altMobNum")}
            </Text>
            <AntdFlex className="fs-3">
              {employeeBasicDetails?.alternate_mobile ? employeeBasicDetails?.alternate_mobile : "-"}
            </AntdFlex>
          </AntdCol>
          <AntdCol span={8}>
            <Text type="secondary" className="fs-3 rs-card-label">
              {translator("employee.basicDetails.personalEmail")}
            </Text>
            <AntdFlex className="fs-3">
              {employeeBasicDetails?.personal_email ? employeeBasicDetails?.personal_email : "-"}
            </AntdFlex>
          </AntdCol>
        </AntdRow>

        <AntdRow gutter={47} className="my-1">
          <AntdCol span={8}>
            <Text type="secondary" className="fs-3 rs-card-label">
              {translator("employee.basicDetails.officialEmail")}
            </Text>
            <AntdFlex className="fs-3">
              {employeeBasicDetails?.official_email ? employeeBasicDetails?.official_email : "-"}
            </AntdFlex>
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
