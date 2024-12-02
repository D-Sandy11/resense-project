import React, { useContext } from "react";
import { EmployeeDetailsContext } from "../../container";
import { AntdButton, AntdCol, AntdFlex, AntdRow, AntdTypography } from "@/core/AntdWrappers";
import { employeePersonalDetailsForm } from "../../constants";
import NewCustomModal from "@/shared/NewCustomModal";
import translator from "@/i18n/translator";
import EmployeePersonalDetailsModalBody from "./EmployeePersonalDetailsModalBody";
import { IEmployeePersonalDetailsComponent } from "../PersonalDetails";
import { LOCK_ICON, NOT_VERIFIED_ICON, UNLOCK_ICON, VERIFIED_ICON } from "@/assets/component-icons";

const { Text, Title } = AntdTypography;
const formName = employeePersonalDetailsForm;

const EmployeePersonalDetailsComponent: React.FC<IEmployeePersonalDetailsComponent> = ({
  form,
  handleOnCancel,
  toggleModalOpen,
  isModalOpen,
  handleFormSubmit,
  employeeFormFields,
  initialValues,
  religionsDropdownData,
  motherTonguesDropdownData,
  casteCategoriesDropdownData,
  castesDropdownData,
  maritalStatusDropdownData,
  handleToggleVerifiedButton,
  handleToggleLockButton,
}) => {
  const employeeBasicDetails = useContext(EmployeeDetailsContext);

  return (
    <AntdFlex vertical className="wp100">
      <AntdFlex align="center" justify="space-between" className="">
        <Title level={5} className="py-1.5 px-0.75">
          Personal Details
        </Title>

        <AntdButton onClick={toggleModalOpen}>Edit</AntdButton>
      </AntdFlex>

      <AntdFlex vertical={true} className="mx-2">
        {initialValues?.include_dental_details && (
          <AntdRow gutter={47}>
            <AntdCol span={12}>
              <AntdFlex>
                <Text type="secondary" className="rs-card-label">
                  {translator("employee.personalDetails.maharashtraStateDentalCouncilRegistrationNo")}
                </Text>
              </AntdFlex>
              <AntdFlex>{employeeBasicDetails?.dental_council_reg_no}</AntdFlex>
            </AntdCol>
            <AntdCol span={12}>
              <Text type="secondary" className="rs-card-label">
                {translator("employee.personalDetails.maharashtraMedicalCouncilRegistrationNo")}
              </Text>
              <AntdFlex>{employeeBasicDetails?.medical_council_reg_no}</AntdFlex>
            </AntdCol>
          </AntdRow>
        )}

        {initialValues?.medical_council_reg_no && (
          <AntdRow gutter={47}>
            <AntdCol span={12}>
              <AntdFlex>
                <Text type="secondary" className="rs-card-label">
                  {translator("employee.personalDetails.mcimRegistrationNo")}
                </Text>
              </AntdFlex>
              <AntdFlex>{employeeBasicDetails?.mcim_reg_no}</AntdFlex>
            </AntdCol>

            <AntdCol span={12}>
              <Text type="secondary" className="rs-card-label">
                {translator("employee.personalDetails.ncismTeacherCodeNo")}
              </Text>
              <AntdFlex>{employeeBasicDetails?.ncism_reg_no}</AntdFlex>
            </AntdCol>
          </AntdRow>
        )}

        <AntdRow gutter={47} className="my-1">
          <AntdCol span={8}>
            <AntdFlex>
              <Text type="secondary" className="rs-card-label">
                {translator("employee.personalDetails.dateOfBirth")}
              </Text>

              <AntdButton
                onClick={() =>
                  handleToggleVerifiedButton(
                    "birth_date_approved",
                    !employeeBasicDetails?.approvals_hash?.birth_date_approved,
                  )
                }
                type="text"
                className="px-0.5 mb-0.5 mr-16"
              >
                {employeeBasicDetails?.approvals_hash?.birth_date_approved ? <VERIFIED_ICON /> : <NOT_VERIFIED_ICON />}
              </AntdButton>

              <AntdButton
                onClick={() =>
                  handleToggleLockButton("birth_date_freezed", !employeeBasicDetails?.freeze_hash?.birth_date_freezed)
                }
                type="text"
                className="px-0.5 mb-0.5 mr-16"
              >
                {employeeBasicDetails?.freeze_hash?.birth_date_freezed ? <LOCK_ICON /> : <UNLOCK_ICON />}
              </AntdButton>
            </AntdFlex>
            <AntdFlex>{employeeBasicDetails?.birth_date}</AntdFlex>
          </AntdCol>

          <AntdCol span={8}>
            <AntdFlex>
              <Text type="secondary" className="rs-card-label">
                {translator("employee.personalDetails.placeOfBirth")}
              </Text>

              <AntdButton
                onClick={() =>
                  handleToggleVerifiedButton(
                    "birth_place_approved",
                    !employeeBasicDetails?.approvals_hash?.birth_place_approved,
                  )
                }
                type="text"
                className="px-0.5 mb-0.5 mr-16"
              >
                {employeeBasicDetails?.approvals_hash?.birth_place_approved ? <VERIFIED_ICON /> : <NOT_VERIFIED_ICON />}
              </AntdButton>

              <AntdButton
                onClick={() =>
                  handleToggleLockButton("birth_place_freezed", !employeeBasicDetails?.freeze_hash?.birth_place_freezed)
                }
                type="text"
                className="px-0.5 mb-0.5 mr-16"
              >
                {employeeBasicDetails?.freeze_hash?.birth_place_freezed ? <LOCK_ICON /> : <UNLOCK_ICON />}
              </AntdButton>
            </AntdFlex>
            <AntdFlex>{employeeBasicDetails?.birth_place}</AntdFlex>
          </AntdCol>

          <AntdCol span={8}>
            <AntdFlex>
              <Text type="secondary" className="rs-card-label">
                {translator("employee.personalDetails.fathersName")}
              </Text>

              <AntdButton
                onClick={() =>
                  handleToggleVerifiedButton(
                    "father_name_approved",
                    !employeeBasicDetails?.approvals_hash?.father_name_approved,
                  )
                }
                type="text"
                className="px-0.5 mb-0.5 mr-16"
              >
                {employeeBasicDetails?.approvals_hash?.father_name_approved ? <VERIFIED_ICON /> : <NOT_VERIFIED_ICON />}
              </AntdButton>

              <AntdButton
                onClick={() =>
                  handleToggleLockButton("father_name_freezed", !employeeBasicDetails?.freeze_hash?.father_name_freezed)
                }
                type="text"
                className="px-0.5 mb-0.5 mr-16"
              >
                {employeeBasicDetails?.freeze_hash?.father_name_freezed ? <LOCK_ICON /> : <UNLOCK_ICON />}
              </AntdButton>
            </AntdFlex>
            <AntdFlex>{employeeBasicDetails?.father_name}</AntdFlex>
          </AntdCol>
        </AntdRow>

        <AntdRow gutter={47} className="my-1">
          <AntdCol span={8}>
            <AntdFlex>
              <Text type="secondary" className="rs-card-label">
                {translator("employee.personalDetails.mothersName")}
              </Text>

              <AntdButton
                onClick={() =>
                  handleToggleVerifiedButton(
                    "mother_name_approved",
                    !employeeBasicDetails?.approvals_hash?.mother_name_approved,
                  )
                }
                type="text"
                className="px-0.5 mb-0.5 mr-16"
              >
                {employeeBasicDetails?.approvals_hash?.mother_name_approved ? <VERIFIED_ICON /> : <NOT_VERIFIED_ICON />}
              </AntdButton>

              <AntdButton
                onClick={() =>
                  handleToggleLockButton("mother_name_freezed", !employeeBasicDetails?.freeze_hash?.mother_name_freezed)
                }
                type="text"
                className="px-0.5 mb-0.5 mr-16"
              >
                {employeeBasicDetails?.freeze_hash?.mother_name_freezed ? <LOCK_ICON /> : <UNLOCK_ICON />}
              </AntdButton>
            </AntdFlex>
            <AntdFlex>{employeeBasicDetails?.mother_name}</AntdFlex>
          </AntdCol>

          <AntdCol span={8}>
            <AntdFlex>
              <Text type="secondary" className="rs-card-label">
                {translator("employee.personalDetails.spousesName")}
              </Text>

              <AntdButton
                onClick={() =>
                  handleToggleVerifiedButton(
                    "spouse_name_approved",
                    !employeeBasicDetails?.approvals_hash?.spouse_name_approved,
                  )
                }
                type="text"
                className="px-0.5 mb-0.5 mr-16"
              >
                {employeeBasicDetails?.approvals_hash?.spouse_name_approved ? <VERIFIED_ICON /> : <NOT_VERIFIED_ICON />}
              </AntdButton>

              <AntdButton
                onClick={() =>
                  handleToggleLockButton("spouse_name_freezed", !employeeBasicDetails?.freeze_hash?.spouse_name_freezed)
                }
                type="text"
                className="px-0.5 mb-0.5 mr-16"
              >
                {employeeBasicDetails?.freeze_hash?.spouse_name_freezed ? <LOCK_ICON /> : <UNLOCK_ICON />}
              </AntdButton>
            </AntdFlex>
            <AntdFlex>{employeeBasicDetails?.spouse_name}</AntdFlex>
          </AntdCol>

          <AntdCol span={8}>
            <AntdFlex>
              <Text type="secondary" className="rs-card-label">
                {translator("employee.personalDetails.maritalStatus")}
              </Text>
            </AntdFlex>
            <AntdFlex>{employeeBasicDetails?.marital_status}</AntdFlex>
          </AntdCol>
        </AntdRow>

        <AntdRow gutter={47} className="my-1">
          <AntdCol span={8}>
            <Text type="secondary" className="rs-card-label">
              {translator("employee.personalDetails.nationality")}
            </Text>
            <AntdFlex>{employeeBasicDetails?.nationality}</AntdFlex>
          </AntdCol>
        </AntdRow>

        <AntdRow gutter={47} className="my-1">
          <AntdCol span={8}>
            <Text type="secondary" className="rs-card-label">
              {translator("employee.personalDetails.motherTongue")}
            </Text>
            <AntdFlex>{employeeBasicDetails?.mother_tongue}</AntdFlex>
          </AntdCol>

          <AntdCol span={8}>
            <AntdFlex>
              <Text type="secondary" className="rs-card-label">
                {translator("employee.personalDetails.religion")}
              </Text>

              <AntdButton
                onClick={() =>
                  handleToggleVerifiedButton(
                    "religion_approved",
                    !employeeBasicDetails?.approvals_hash?.religion_approved,
                  )
                }
                type="text"
                className="px-0.5 mb-0.5 mr-16"
              >
                {employeeBasicDetails?.approvals_hash?.religion_approved ? <VERIFIED_ICON /> : <NOT_VERIFIED_ICON />}
              </AntdButton>

              <AntdButton
                onClick={() =>
                  handleToggleLockButton("religion_freezed", !employeeBasicDetails?.freeze_hash?.religion_freezed)
                }
                type="text"
                className="px-0.5 mb-0.5 mr-16"
              >
                {employeeBasicDetails?.freeze_hash?.religion_freezed ? <LOCK_ICON /> : <UNLOCK_ICON />}
              </AntdButton>
            </AntdFlex>
            <AntdFlex>{employeeBasicDetails?.religion}</AntdFlex>
          </AntdCol>

          <AntdCol span={8}>
            <AntdFlex>
              <Text type="secondary" className="rs-card-label">
                {translator("employee.personalDetails.caste")}
              </Text>

              <AntdButton
                onClick={() =>
                  handleToggleVerifiedButton("caste_approved", !employeeBasicDetails?.approvals_hash?.caste_approved)
                }
                type="text"
                className="px-0.5 mb-0.5 mr-16"
              >
                {employeeBasicDetails?.approvals_hash?.caste_approved ? <VERIFIED_ICON /> : <NOT_VERIFIED_ICON />}
              </AntdButton>

              <AntdButton
                onClick={() =>
                  handleToggleLockButton("caste_freezed", !employeeBasicDetails?.freeze_hash?.caste_freezed)
                }
                type="text"
                className="px-0.5 mb-0.5 mr-16"
              >
                {employeeBasicDetails?.freeze_hash?.caste_freezed ? <LOCK_ICON /> : <UNLOCK_ICON />}
              </AntdButton>
            </AntdFlex>
            <AntdFlex>{employeeBasicDetails?.caste}</AntdFlex>
          </AntdCol>
        </AntdRow>

        <AntdRow gutter={47} className="my-1">
          <AntdCol span={8}>
            <AntdFlex>
              <Text type="secondary" className="rs-card-label">
                {translator("employee.personalDetails.casteCategory")}
              </Text>

              <AntdButton
                onClick={() =>
                  handleToggleVerifiedButton(
                    "caste_category_approved",
                    !employeeBasicDetails?.approvals_hash?.caste_category_approved,
                  )
                }
                type="text"
                className="px-0.5 mb-0.5 mr-16"
              >
                {employeeBasicDetails?.approvals_hash?.caste_category_approved ? (
                  <VERIFIED_ICON />
                ) : (
                  <NOT_VERIFIED_ICON />
                )}
              </AntdButton>

              <AntdButton
                onClick={() =>
                  handleToggleLockButton(
                    "caste_category_freezed",
                    !employeeBasicDetails?.freeze_hash?.caste_category_freezed,
                  )
                }
                type="text"
                className="px-0.5 mb-0.5 mr-16"
              >
                {employeeBasicDetails?.freeze_hash?.caste_category_freezed ? <LOCK_ICON /> : <UNLOCK_ICON />}
              </AntdButton>
            </AntdFlex>
            <AntdFlex>{employeeBasicDetails?.caste_category}</AntdFlex>
          </AntdCol>

          <AntdCol span={8}>
            <AntdFlex>
              <Text type="secondary" className="rs-card-label">
                {translator("employee.personalDetails.subCaste")}
              </Text>

              <AntdButton
                onClick={() =>
                  handleToggleVerifiedButton(
                    "sub_caste_approved",
                    !employeeBasicDetails?.approvals_hash?.sub_caste_approved,
                  )
                }
                type="text"
                className="px-0.5 mb-0.5 mr-16"
              >
                {employeeBasicDetails?.approvals_hash?.sub_caste_approved ? <VERIFIED_ICON /> : <NOT_VERIFIED_ICON />}
              </AntdButton>

              <AntdButton
                onClick={() =>
                  handleToggleLockButton("sub_caste_freezed", !employeeBasicDetails?.freeze_hash?.sub_caste_freezed)
                }
                type="text"
                className="px-0.5 mb-0.5 mr-16"
              >
                {employeeBasicDetails?.freeze_hash?.sub_caste_freezed ? <LOCK_ICON /> : <UNLOCK_ICON />}
              </AntdButton>
            </AntdFlex>
            <AntdFlex>{employeeBasicDetails?.sub_caste}</AntdFlex>
          </AntdCol>

          <AntdCol span={8}>
            <Text type="secondary" className="rs-card-label">
              {translator("employee.personalDetails.heightInCm")}
            </Text>
            <AntdFlex>{employeeBasicDetails?.height_in_cm}</AntdFlex>
          </AntdCol>
        </AntdRow>

        <AntdRow gutter={47} className="my-1">
          <AntdCol span={8}>
            <AntdFlex>
              <Text type="secondary" className="rs-card-label">
                {translator("employee.personalDetails.handicapped")}
              </Text>

              <AntdButton
                onClick={() =>
                  handleToggleVerifiedButton(
                    "handicapped_approved",
                    !employeeBasicDetails?.approvals_hash?.handicapped_approved,
                  )
                }
                type="text"
                className="px-0.5 mb-0.5 mr-16"
              >
                {employeeBasicDetails?.approvals_hash?.handicapped_approved ? <VERIFIED_ICON /> : <NOT_VERIFIED_ICON />}
              </AntdButton>

              <AntdButton
                onClick={() =>
                  handleToggleLockButton("handicapped_freezed", !employeeBasicDetails?.freeze_hash?.handicapped_freezed)
                }
                type="text"
                className="px-0.5 mb-0.5 mr-16"
              >
                {employeeBasicDetails?.freeze_hash?.handicapped_freezed ? <LOCK_ICON /> : <UNLOCK_ICON />}
              </AntdButton>
            </AntdFlex>
            <AntdFlex>{employeeBasicDetails?.handicapped}</AntdFlex>
          </AntdCol>

          <AntdCol span={8}>
            <Text type="secondary" className="rs-card-label">
              {translator("employee.personalDetails.anniversaryDate")}
            </Text>
            <AntdFlex>{employeeBasicDetails?.anniversary_date}</AntdFlex>
          </AntdCol>
        </AntdRow>
      </AntdFlex>

      {isModalOpen && (
        <NewCustomModal
          form={form}
          formName={formName}
          title={translator("employee.personalDetails.editPersonalDetails")}
          isOpen={isModalOpen}
          closable={false}
          footer={null}
          primaryButtonText={translator("employee.personalDetails.update")}
          cancelText={translator("courseMaster.cancelButton")}
          handleOnCancel={handleOnCancel}
          className="rs-org-modal rs-org-modal-md scrollable-modal"
          centered={true}
        >
          <EmployeePersonalDetailsModalBody
            formName={formName}
            form={form}
            handleFormSubmit={handleFormSubmit}
            initialValues={initialValues}
            employeeFormFields={employeeFormFields}
            religionsDropdownData={religionsDropdownData}
            motherTonguesDropdownData={motherTonguesDropdownData}
            casteCategoriesDropdownData={casteCategoriesDropdownData}
            castesDropdownData={castesDropdownData}
            maritalStatusDropdownData={maritalStatusDropdownData}
          />
        </NewCustomModal>
      )}
    </AntdFlex>
  );
};

export default EmployeePersonalDetailsComponent;
