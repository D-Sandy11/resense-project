import React from "react";

import { AntdButton, AntdCol, AntdDivider, AntdFlex, AntdRow, AntdTypography } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import { IEmployeeDetailsAddressComponent } from "../Address";
import NewCustomModal from "@/shared/NewCustomModal";
import { addressesForm } from "../constants";
import EmployeeAddressModalBody from "./EmployeeAddressModalBody";

const { Text, Title } = AntdTypography;

const formName = addressesForm;

const EmployeeDetailsAddressComponent: React.FC<IEmployeeDetailsAddressComponent> = ({
  form,
  isModalOpen,
  toggleModalOpen,
  handleOnCancel,
  countryDataDropdownData,
  permanentStatesDropdownData,
  presentStatesDropdownData,
  handleOnCreateSubmit,
  handleOnEditSubmit,
  addressDetailsData,
  handleOnCancelEdit,
  permanentAddressData,
  presentAddressData,
  // isEditAction,
  // handleFormSubmit,
  // initialValues,
}) => {
  const isEditAction = addressDetailsData?.length;

  return (
    <AntdFlex vertical className="wp100">
      <AntdFlex align="center" justify="space-between" className="">
        <Title level={4} className="py-1 px-0.75">
          {translator("employee.address.addressTab")}
        </Title>

        <AntdButton onClick={toggleModalOpen}>{isEditAction ? "Edit" : "Create"}</AntdButton>
      </AntdFlex>

      <AntdFlex vertical={true} className="mx-2">
        {permanentAddressData && (
          <>
            <AntdFlex>
              <Title level={5}>{translator("employee.address.permanentAddress")}</Title>
            </AntdFlex>
            <AntdRow gutter={47} className="mb-0.5">
              {/* Address Line 1 */}
              <AntdCol span={8}>
                <Text type="secondary" className="rs-card-label">
                  {translator("employee.address.line1")}
                </Text>
                <AntdFlex>{permanentAddressData?.attributes?.line1}</AntdFlex>
              </AntdCol>

              {/* Address Line 2 */}
              <AntdCol span={8}>
                <Text type="secondary" className="rs-card-label">
                  {translator("employee.address.line2")}
                </Text>
                <AntdFlex>{permanentAddressData?.attributes?.line2}</AntdFlex>
              </AntdCol>
            </AntdRow>

            <AntdRow gutter={47} className="mb-0.5">
              <AntdCol span={8}>
                <Text type="secondary" className="rs-card-label">
                  {translator("employee.address.district")}
                </Text>
                <AntdFlex>{permanentAddressData?.attributes?.city}</AntdFlex>
              </AntdCol>

              <AntdCol span={8}>
                <Text type="secondary" className="rs-card-label">
                  {translator("employee.address.pinCode")}
                </Text>
                <AntdFlex>{permanentAddressData?.attributes?.pincode}</AntdFlex>
              </AntdCol>

              <AntdCol span={8}>
                <Text type="secondary" className="rs-card-label">
                  {translator("employee.address.locationCategory")}
                </Text>
                <AntdFlex>{permanentAddressData?.attributes?.location_category}</AntdFlex>
              </AntdCol>
            </AntdRow>

            {/* Country, State */}
            <AntdRow gutter={47} className="mb-0.5">
              <AntdCol span={8}>
                <Text type="secondary" className="rs-card-label">
                  {translator("employee.address.country")}
                </Text>
                <AntdFlex>{permanentAddressData?.attributes?.country}</AntdFlex>
              </AntdCol>

              <AntdCol span={8}>
                <Text type="secondary" className="rs-card-label">
                  {translator("employee.address.state")}
                </Text>
                <AntdFlex>{permanentAddressData?.attributes?.state}</AntdFlex>
              </AntdCol>
            </AntdRow>
          </>
        )}

        {/* Divider should only come when there is present Address and permanent data both */}
        {permanentAddressData && presentAddressData && <AntdDivider />}

        {presentAddressData && (
          <>
            <AntdFlex>
              <Title level={5}>{translator("employee.address.presentAddress")}</Title>
            </AntdFlex>
            <AntdRow gutter={47} className="mb-0.5">
              {/* Address Line 1 */}
              <AntdCol span={8}>
                <Text type="secondary" className="rs-card-label">
                  {translator("employee.address.line1")}
                </Text>
                <AntdFlex>{presentAddressData?.attributes?.line1}</AntdFlex>
              </AntdCol>

              {/* Address Line 2 */}
              <AntdCol span={8}>
                <Text type="secondary" className="rs-card-label">
                  {translator("employee.address.line2")}
                </Text>
                <AntdFlex>{presentAddressData?.attributes?.line2}</AntdFlex>
              </AntdCol>
            </AntdRow>

            <AntdRow gutter={47} className="mb-0.5">
              <AntdCol span={8}>
                <Text type="secondary" className="rs-card-label">
                  {translator("employee.address.district")}
                </Text>
                <AntdFlex>{presentAddressData?.attributes?.city}</AntdFlex>
              </AntdCol>

              <AntdCol span={8}>
                <Text type="secondary" className="rs-card-label">
                  {translator("employee.address.pinCode")}
                </Text>
                <AntdFlex>{presentAddressData?.attributes?.pincode}</AntdFlex>
              </AntdCol>

              <AntdCol span={8}>
                <Text type="secondary" className="rs-card-label">
                  {translator("employee.address.locationCategory")}
                </Text>
                <AntdFlex>{presentAddressData?.attributes?.location_category}</AntdFlex>
              </AntdCol>
            </AntdRow>

            {/* Country, State */}
            <AntdRow gutter={47} className="mb-0.5">
              <AntdCol span={8}>
                <Text type="secondary" className="rs-card-label">
                  {translator("employee.address.country")}
                </Text>
                <AntdFlex>{presentAddressData?.attributes?.country}</AntdFlex>
              </AntdCol>

              <AntdCol span={8}>
                <Text type="secondary" className="rs-card-label">
                  {translator("employee.address.state")}
                </Text>
                <AntdFlex>{presentAddressData?.attributes?.state}</AntdFlex>
              </AntdCol>
            </AntdRow>
          </>
        )}
      </AntdFlex>

      {isModalOpen && (
        <NewCustomModal
          form={form}
          formName={formName}
          title={
            isEditAction ? translator("employee.address.editAddress") : translator("employee.address.createAddress")
          }
          isOpen={isModalOpen}
          closable={false}
          footer={null}
          primaryButtonText={
            isEditAction ? translator("employee.personalDetails.update") : translator("employee.personalDetails.create")
          }
          cancelText={translator("courseMaster.cancelButton")}
          handleOnCancel={isEditAction ? handleOnCancelEdit : handleOnCancel}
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
            handleFormSubmit={isEditAction ? handleOnEditSubmit : handleOnCreateSubmit}
            // handleOnCancelEdit={handleOnCancelEdit}
            // handleFormSubmit={}
          />
        </NewCustomModal>
      )}
    </AntdFlex>
  );
};

export default EmployeeDetailsAddressComponent;
