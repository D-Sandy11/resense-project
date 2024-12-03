import React from "react";

import { AntdButton, AntdCol, AntdDivider, AntdFlex, AntdRow, AntdTypography } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import { IEmployeeDetailsAddressComponent } from "../Address";
import NewCustomModal from "@/shared/NewCustomModal";
import { addressesForm } from "../constants";
import EmployeeAddressModalBody from "./EmployeeAddressModalBody";

const { Text } = AntdTypography;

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
}) => {
  const isEditAction = addressDetailsData?.length;

  return (
    <AntdFlex vertical className="wp100">
      <AntdFlex align="center" justify="space-between">
        <Text className="py-1 px-0.75 fs-6 fw-bold mb-0">{translator("employee.address.addressTab")}</Text>

        <AntdButton onClick={toggleModalOpen}>{isEditAction ? "Edit" : "Create"}</AntdButton>
      </AntdFlex>

      <AntdFlex vertical={true} className="mx-2">
        {!permanentAddressData && !presentAddressData && (
          <>
            <AntdFlex justify="center" align="middle" className="wp100">
              <Text className="fs-5 mb-0.25">{translator("employee.address.noAddressPresent")}</Text>
            </AntdFlex>
          </>
        )}

        {permanentAddressData && (
          <>
            <AntdFlex>
              <Text className="fs-5 fw-bold mb-0.25">{translator("employee.address.permanentAddress")}</Text>
            </AntdFlex>
            <AntdRow gutter={47} className="mb-0.5">
              {/* Address Line 1 */}
              <AntdCol span={8}>
                <Text type="secondary" className="fs-3 rs-card-label">
                  {translator("employee.address.line1")}
                </Text>
                <AntdFlex className="fs-3">{permanentAddressData?.attributes?.line1}</AntdFlex>
              </AntdCol>

              {/* Address Line 2 */}
              <AntdCol span={8}>
                <Text type="secondary" className="fs-3 rs-card-label">
                  {translator("employee.address.line2")}
                </Text>
                <AntdFlex className="fs-3">{permanentAddressData?.attributes?.line2}</AntdFlex>
              </AntdCol>
            </AntdRow>

            <AntdRow gutter={47} className="mb-0.5">
              <AntdCol span={8}>
                <Text type="secondary" className="fs-3 rs-card-label">
                  {translator("employee.address.district")}
                </Text>
                <AntdFlex className="fs-3">{permanentAddressData?.attributes?.city}</AntdFlex>
              </AntdCol>

              <AntdCol span={8}>
                <Text type="secondary" className="fs-3 rs-card-label">
                  {translator("employee.address.pinCode")}
                </Text>
                <AntdFlex className="fs-3">{permanentAddressData?.attributes?.pincode}</AntdFlex>
              </AntdCol>

              <AntdCol span={8}>
                <Text type="secondary" className="fs-3 rs-card-label">
                  {translator("employee.address.locationCategory")}
                </Text>
                <AntdFlex className="fs-3">{permanentAddressData?.attributes?.location_category}</AntdFlex>
              </AntdCol>
            </AntdRow>

            {/* Country, State */}
            <AntdRow gutter={47} className="mb-0.5">
              <AntdCol span={8}>
                <Text type="secondary" className="fs-3 rs-card-label">
                  {translator("employee.address.country")}
                </Text>
                <AntdFlex className="fs-3">{permanentAddressData?.attributes?.country}</AntdFlex>
              </AntdCol>

              <AntdCol span={8}>
                <Text type="secondary" className="fs-3 rs-card-label">
                  {translator("employee.address.state")}
                </Text>
                <AntdFlex className="fs-3">{permanentAddressData?.attributes?.state}</AntdFlex>
              </AntdCol>
            </AntdRow>
          </>
        )}

        {/* Divider should only come when there is present Address and permanent data both */}
        {permanentAddressData && presentAddressData && <AntdDivider />}

        {presentAddressData && (
          <>
            <AntdFlex>
              {/* fs-5 */}
              <Text className="fs-5 fw-bold mb-0.25">{translator("employee.address.presentAddress")}</Text>
            </AntdFlex>
            <AntdRow gutter={47} className="mb-0.5">
              {/* Address Line 1 */}
              <AntdCol span={8}>
                <Text type="secondary" className="fs-3 rs-card-label">
                  {translator("employee.address.line1")}
                </Text>
                <AntdFlex className="fs-3">{presentAddressData?.attributes?.line1}</AntdFlex>
              </AntdCol>

              {/* Address Line 2 */}
              <AntdCol span={8}>
                <Text type="secondary" className="fs-3 rs-card-label">
                  {translator("employee.address.line2")}
                </Text>
                <AntdFlex className="fs-3">{presentAddressData?.attributes?.line2}</AntdFlex>
              </AntdCol>
            </AntdRow>

            <AntdRow gutter={47} className="mb-0.5">
              <AntdCol span={8}>
                <Text type="secondary" className="fs-3 rs-card-label">
                  {translator("employee.address.district")}
                </Text>
                <AntdFlex className="fs-3">{presentAddressData?.attributes?.city}</AntdFlex>
              </AntdCol>

              <AntdCol span={8}>
                <Text type="secondary" className="fs-3 rs-card-label">
                  {translator("employee.address.pinCode")}
                </Text>
                <AntdFlex className="fs-3">{presentAddressData?.attributes?.pincode}</AntdFlex>
              </AntdCol>

              <AntdCol span={8}>
                <Text type="secondary" className="fs-3 rs-card-label">
                  {translator("employee.address.locationCategory")}
                </Text>
                <AntdFlex className="fs-3">{presentAddressData?.attributes?.location_category}</AntdFlex>
              </AntdCol>
            </AntdRow>

            {/* Country, State */}
            <AntdRow gutter={47} className="mb-0.5">
              <AntdCol span={8}>
                <Text type="secondary" className="fs-3 rs-card-label">
                  {translator("employee.address.country")}
                </Text>
                <AntdFlex className="fs-3">{presentAddressData?.attributes?.country}</AntdFlex>
              </AntdCol>

              <AntdCol span={8}>
                <Text type="secondary" className="fs-3 rs-card-label">
                  {translator("employee.address.state")}
                </Text>
                <AntdFlex className="fs-3">{presentAddressData?.attributes?.state}</AntdFlex>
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
