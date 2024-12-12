import React from "react";

import HTMLReactParser from "html-react-parser/lib/index";

import { AntdFlex, Typography, AntdDivider, AntdButton, AntdRow, AntdCol, AntdImage } from "@/core/AntdWrappers";

import CustomModal from "@/shared/CustomModal";
import BasicDetailsEditModal from "@/features/Settings/UniversityOrInstitute/BasicDetails/components/BasicDetailsEditModal";

//TO DO We are goign to use this in future
//import orgIcon from "@/assets/images/logo.png";
//import { basicDetailsInitialValues } from "@/features/Settings/UniversityOrInstitute/utils";
import translator from "@/i18n/translator";

import { IBasicDetailsComponentProps } from "@/features/Settings/UniversityOrInstitute/universityOrInstitute";

import orgIcon from "@/assets/images/logo.png";
import { EDIT } from "@/assets/all-svg";
import { UNIVERSITY } from "@/features/Settings/constants";

const { Text } = Typography;

const BasicDetailsComponent: React.FC<IBasicDetailsComponentProps> = ({
  formik,
  isBasicDetailsModalOpen,
  toggleBasicDetailsModalOpen,
  handleFormSubmit,
  countryOptions,
  stateOptions,
  onCountryChange,
  basicDetailsInitialValues,
  organisation_type,
}) => {
  return (
    <AntdFlex vertical className="flex-1 ovf-y">
      <AntdFlex justify="space-between" className="rs-action-item-wrap p-abs">
        <AntdFlex>
          <AntdButton
            type="primary"
            ghost
            icon={HTMLReactParser(EDIT)}
            onClick={toggleBasicDetailsModalOpen}
            className="d-flex align-center"
          >
            {translator("settings.uniInstDetails.edit")}
          </AntdButton>
        </AntdFlex>
      </AntdFlex>
      <AntdFlex vertical justify="flex-start" className="py-1.5 px-2.5 flex-1 ovf-y">
        <AntdFlex vertical justify="space-between">
          <AntdRow>
            <AntdCol span={16}>
              <AntdFlex className="pb-1">
                <Text className="fw-medium">{translator("settings.uniInstDetails.name")}</Text>
              </AntdFlex>
              <AntdFlex vertical gap={16} className="pl-1">
                <AntdFlex vertical>
                  <Text className="fs-3 form-label-text d-block mb-0.5">
                    {organisation_type == UNIVERSITY
                      ? translator("settings.uniInstDetails.universityName")
                      : translator("settings.uniInstDetails.instituteName")}
                  </Text>

                  <Text className="fs-4 form-text">{basicDetailsInitialValues.uniInstName}</Text>
                </AntdFlex>

                <AntdFlex vertical>
                  <Text className="fs-3 form-label-text d-block mb-0.5">
                    {translator("settings.uniInstDetails.displayName")}
                  </Text>
                  <Text className="fs-4 form-text">{basicDetailsInitialValues.displayName}</Text>
                </AntdFlex>
              </AntdFlex>
            </AntdCol>

            <AntdCol span={8}>
              <AntdFlex vertical>
                <AntdFlex className="pt-2">
                  <AntdImage width={100} src={orgIcon} />
                </AntdFlex>
              </AntdFlex>
            </AntdCol>
          </AntdRow>
        </AntdFlex>

        <AntdDivider />

        <AntdFlex vertical gap={12}>
          <AntdFlex>
            <Text className="fw-medium">{translator("settings.uniInstDetails.address")}</Text>
          </AntdFlex>

          <AntdRow gutter={[20, 20]} className="pl-1">
            <AntdCol span={8}>
              <Text className="fs-3 form-label-text d-block mb-0.5">
                {translator("settings.uniInstDetails.address1")}
              </Text>
              <AntdFlex vertical gap="small">
                <Text className="fs-4 form-text">{basicDetailsInitialValues.addressLine1}</Text>
              </AntdFlex>
            </AntdCol>
            <AntdCol span={8}>
              <Text className="fs-3 form-label-text d-block mb-0.5">
                {translator("settings.uniInstDetails.address2")}
              </Text>
              <AntdFlex vertical gap="small">
                <Text className="fs-4 form-text">{basicDetailsInitialValues.addressLine2}</Text>
              </AntdFlex>
            </AntdCol>
            <AntdCol span={8}>
              <Text className="fs-3 form-label-text d-block mb-0.5">{translator("settings.uniInstDetails.city")}</Text>
              <Text className="fs-4 form-text">{basicDetailsInitialValues.city}</Text>
            </AntdCol>

            <AntdCol span={8}>
              <Text className="fs-3 form-label-text d-block mb-0.5">
                {translator("settings.uniInstDetails.pincode")}
              </Text>
              <Text className="fs-4 form-text">{basicDetailsInitialValues.pincode}</Text>
            </AntdCol>
            <AntdCol span={8}>
              <Text className="fs-3 form-label-text d-block mb-0.5">
                {translator("settings.uniInstDetails.country")}
              </Text>
              <Text className="fs-4 form-text">{basicDetailsInitialValues.country}</Text>
            </AntdCol>
            <AntdCol span={8}>
              <Text className="fs-3 form-label-text d-block mb-0.5">{translator("settings.uniInstDetails.state")}</Text>
              <Text className="fs-4 form-text">{basicDetailsInitialValues.state}</Text>
            </AntdCol>
          </AntdRow>
        </AntdFlex>

        <AntdDivider />

        <AntdFlex vertical gap={12}>
          <AntdFlex>
            <Text className="fw-medium">{translator("settings.uniInstDetails.contact")}</Text>
          </AntdFlex>

          <AntdRow gutter={[20, 20]} className="pl-1">
            <AntdCol span={8}>
              <AntdFlex vertical gap="small">
                <Text className="fs-3 form-label-text">{translator("settings.uniInstDetails.emailId")}</Text>
                <Text className="fs-4 form-text">{basicDetailsInitialValues.emailId}</Text>
              </AntdFlex>
            </AntdCol>
            <AntdCol span={8}>
              <AntdFlex vertical gap="small">
                <Text className="fs-3 form-label-text">{translator("settings.uniInstDetails.contactNumber")}</Text>
                <Text className="fs-4 form-text">{basicDetailsInitialValues.contactNumber}</Text>
              </AntdFlex>
            </AntdCol>
          </AntdRow>
        </AntdFlex>

        <AntdDivider />

        <AntdFlex vertical gap={12}>
          <AntdFlex>
            <Text className="fw-medium">{translator("settings.uniInstDetails.establishment")}</Text>
          </AntdFlex>
          <AntdFlex vertical gap={4} className="pl-1">
            <Text className="fs-3 form-label-text">{translator("settings.uniInstDetails.establishmentAndComm")}</Text>
            <Text className="fs-4 form-text">{basicDetailsInitialValues.establishment_year}</Text>
          </AntdFlex>
        </AntdFlex>

        {/* // To do:  we are going to use this code later for Icon */}
        {/* <AntdDivider />
        <AntdFlex vertical gap={12} className="px-2">
          <AntdFlex>
            <Text className="fw-medium">{translator("settings.uniInstDetails.orgLogo")}</Text>
          </AntdFlex>
          <AntdFlex>
            <AntdImage width={100} src={orgIcon} />
          </AntdFlex>
        </AntdFlex> */}
      </AntdFlex>
      {isBasicDetailsModalOpen && (
        <CustomModal
          title={
            organisation_type == UNIVERSITY
              ? translator("settings.uniInstDetails.editUniDetails")
              : translator("settings.uniInstDetails.editInstDetails")
          }
          isOpen={isBasicDetailsModalOpen}
          closable={false}
          footer={null}
          primaryButtonText={translator("settings.uniInstDetails.update")}
          cancelText={translator("settings.uniInstDetails.cancel")}
          handlePrimaryButtonClick={handleFormSubmit}
          handleOnCancel={toggleBasicDetailsModalOpen}
          className="full-screen-modal"
        >
          <BasicDetailsEditModal
            setFieldValue={formik.setFieldValue}
            handleChange={formik.handleChange}
            values={formik.values}
            errors={formik.errors}
            touched={formik.touched}
            countryOptions={countryOptions}
            stateOptions={stateOptions}
            onCountryChange={onCountryChange}
            organisation_type={organisation_type}
          />
        </CustomModal>
      )}
    </AntdFlex>
  );
};

export default BasicDetailsComponent;
