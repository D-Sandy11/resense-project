import React, { useContext } from "react";
import { EmployeeDetailsContext } from "../../container";
import { AntdButton, AntdCol, AntdFlex, AntdRow, AntdTypography } from "@/core/AntdWrappers";
import { employeePersonalDetailsForm } from "../../constants";
import NewCustomModal from "@/shared/NewCustomModal";
import translator from "@/i18n/translator";
import EmployeePersonalDetailsModalBody from "./EmployeePersonalDetailsModalBody";
import { IEmployeePersonalDetailsComponent } from "../PersonalDetails";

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
              <Text type="secondary" className="rs-card-label">
                {translator("employee.personalDetails.maharashtraStateDentalCouncilRegistrationNo")}
              </Text>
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
              <Text type="secondary" className="rs-card-label">
                {translator("employee.personalDetails.mcimRegistrationNo")}
              </Text>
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
            <Text type="secondary" className="rs-card-label">
              {translator("employee.personalDetails.dateOfBirth")}
            </Text>
            <AntdFlex>{employeeBasicDetails?.birth_date}</AntdFlex>
          </AntdCol>

          <AntdCol span={8}>
            <Text type="secondary" className="rs-card-label">
              {translator("employee.personalDetails.placeOfBirth")}
            </Text>
            <AntdFlex>{employeeBasicDetails?.birth_place}</AntdFlex>
          </AntdCol>

          <AntdCol span={8}>
            <Text type="secondary" className="rs-card-label">
              {translator("employee.personalDetails.fathersName")}
            </Text>
            <AntdFlex>{employeeBasicDetails?.father_name}</AntdFlex>
          </AntdCol>
        </AntdRow>

        <AntdRow gutter={47} className="my-1">
          <AntdCol span={8}>
            <Text type="secondary" className="rs-card-label">
              {translator("employee.personalDetails.mothersName")}
            </Text>
            <AntdFlex>{employeeBasicDetails?.mother_name}</AntdFlex>
          </AntdCol>

          <AntdCol span={8}>
            <Text type="secondary" className="rs-card-label">
              {translator("employee.personalDetails.spousesName")}
            </Text>
            <AntdFlex>{employeeBasicDetails?.spouse_name}</AntdFlex>
          </AntdCol>

          <AntdCol span={8}>
            <Text type="secondary" className="rs-card-label">
              {translator("employee.personalDetails.maritalStatus")}
            </Text>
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
            <Text type="secondary" className="rs-card-label">
              {translator("employee.personalDetails.religion")}
            </Text>
            <AntdFlex>{employeeBasicDetails?.religion}</AntdFlex>
          </AntdCol>

          <AntdCol span={8}>
            <Text type="secondary" className="rs-card-label">
              {translator("employee.personalDetails.caste")}
            </Text>
            <AntdFlex>{employeeBasicDetails?.caste}</AntdFlex>
          </AntdCol>
        </AntdRow>

        <AntdRow gutter={47} className="my-1">
          <AntdCol span={8}>
            <Text type="secondary" className="rs-card-label">
              {translator("employee.personalDetails.casteCategory")}
            </Text>
            <AntdFlex>{employeeBasicDetails?.caste_category}</AntdFlex>
          </AntdCol>

          <AntdCol span={8}>
            <Text type="secondary" className="rs-card-label">
              {translator("employee.personalDetails.subCaste")}
            </Text>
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
            <Text type="secondary" className="rs-card-label">
              {translator("employee.personalDetails.handicapped")}
            </Text>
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
