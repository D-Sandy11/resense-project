import React from "react";

import HTMLReactParser from "html-react-parser/lib/index";

import { AntdFlex, Typography, AntdDivider, AntdButton, AntdImage, AntdRow, AntdCol } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";

import orgIcon from "@/assets/images/logo.png";
import { basicDetailsInitialValues } from "@/features/Settings/UniversityOrInstitute/utils";
import CustomModal from "@/shared/CustomModal";
import BasicDetailsEditModal from "./BasicDetailsEditModal";
import { IbasicDetailsComponentProps } from "../universityOrInstitute";
import { EDIT } from "@/assets/all-svg";

const { Text } = Typography;

const BasicDetailsComponent: React.FC<IbasicDetailsComponentProps> = ({
  formik,
  isBasicDetailsModalOpen,
  toggleBasicDetailsModalOpen,
  handleFormSubmit,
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
      <AntdFlex vertical justify="flex-start" className="py-1.5 flex-1 ovf-y">
        <AntdFlex vertical gap={12} className="px-2">
          <AntdFlex>
            <Text className="fw-medium">{translator("settings.uniInstDetails.name")}</Text>
          </AntdFlex>

          <AntdFlex vertical>
            <AntdFlex vertical gap="small">
              <Text className="fs-3 form-label-text">
                {translator("settings.uniInstDetails.uniInstName")}
                <Text className="error-message fs-2">*</Text>
              </Text>
              <Text className="fs-4 form-text">{basicDetailsInitialValues.uniInstName}</Text>
            </AntdFlex>

            <AntdFlex vertical gap="small">
              <Text className="fs-3 form-label-text">
                {translator("settings.uniInstDetails.displayName")}
                <span className="error-message fs-2">*</span>
              </Text>
              <Text className="fs-4 form-text">{basicDetailsInitialValues.displayName}</Text>
            </AntdFlex>
          </AntdFlex>
        </AntdFlex>

        <AntdDivider />

        <AntdFlex vertical gap={12} className="px-2">
          <AntdFlex>
            <Text className="fw-medium">{translator("settings.uniInstDetails.address")}</Text>
          </AntdFlex>

          <AntdRow gutter={[20, 20]}>
            <AntdCol span={8}>
              <AntdFlex vertical gap="small">
                <Text className="fs-3 form-label-text">
                  {translator("settings.uniInstDetails.address")}
                  <span className="error-message fs-2">*</span>
                </Text>
                <Text className="fs-4 form-text">{basicDetailsInitialValues.addressLine1}</Text>
                <Text className="fs-4 form-text">{basicDetailsInitialValues.addressLine2}</Text>
              </AntdFlex>
            </AntdCol>

            <AntdCol span={8}>
              <AntdFlex vertical gap="small">
                <Text className="fs-3 form-label-text">
                  {translator("settings.uniInstDetails.city")}
                  <span className="error-message fs-2">*</span>
                </Text>
                <Text className="fs-4 form-text">{basicDetailsInitialValues.city}</Text>
              </AntdFlex>
            </AntdCol>

            <AntdCol span={8}>
              <AntdFlex vertical gap="small">
                <Text className="fs-3 form-label-text">
                  {translator("settings.uniInstDetails.pincode")}
                  <span className="error-message fs-2">*</span>
                </Text>
                <Text className="fs-4 form-text">{basicDetailsInitialValues.pincode}</Text>
              </AntdFlex>
            </AntdCol>
            <AntdCol span={8}>
              <AntdFlex vertical gap="small">
                <Text className="fs-3 form-label-text">
                  {translator("settings.uniInstDetails.country")}
                  <span className="error-message fs-2">*</span>
                </Text>
                <Text className="fs-4 form-text">{basicDetailsInitialValues.country}</Text>
              </AntdFlex>
            </AntdCol>
            <AntdCol span={8}>
              <AntdFlex vertical gap="small">
                <Text className="fs-3 form-label-text">
                  {translator("settings.uniInstDetails.state")}
                  <span className="error-message fs-2">*</span>
                </Text>
                <Text className="fs-4 form-text">{basicDetailsInitialValues.state}</Text>
              </AntdFlex>
            </AntdCol>
          </AntdRow>
        </AntdFlex>

        <AntdDivider />

        <AntdFlex vertical gap={12} className="px-2">
          <AntdFlex>
            <Text className="fw-medium">{translator("settings.uniInstDetails.contact")}</Text>
          </AntdFlex>

          <AntdRow gutter={[20, 20]}>
            <AntdCol span={8}>
              <AntdFlex vertical gap={4}>
                <Text className="fs-3 form-label-text">{translator("settings.uniInstDetails.emailId")}</Text>
                <Text className="fs-4 form-text">{basicDetailsInitialValues.emailId}</Text>
              </AntdFlex>
            </AntdCol>
            <AntdCol span={8}>
              <AntdFlex vertical gap={4}>
                <Text className="fs-3 form-label-text">{translator("settings.uniInstDetails.contactNumber")}</Text>
                <Text className="fs-4 form-text">{basicDetailsInitialValues.contactNumber}</Text>
              </AntdFlex>
            </AntdCol>
          </AntdRow>
        </AntdFlex>

        <AntdDivider />

        <AntdFlex vertical gap={12} className="px-2">
          <AntdFlex>
            <Text className="fw-medium">{translator("settings.uniInstDetails.establishment")}</Text>
          </AntdFlex>
          <AntdFlex vertical gap={4}>
            <Text className="fs-3 form-label-text">{translator("settings.uniInstDetails.establishmentAndComm")}</Text>
            <Text className="fs-4 form-text">2019-2020</Text>
          </AntdFlex>
        </AntdFlex>

        <AntdDivider />

        <AntdFlex vertical gap={12} className="px-2">
          <AntdFlex>
            <Text className="fw-medium">{translator("settings.uniInstDetails.orgLogo")}</Text>
          </AntdFlex>
          <AntdFlex>
            <AntdImage width={100} src={orgIcon} />
          </AntdFlex>
        </AntdFlex>
      </AntdFlex>

      <CustomModal
        title={translator("settings.uniInstDetails.editUniInstDetails")}
        isOpen={isBasicDetailsModalOpen}
        closable={false}
        footer={null}
        primaryButtonText="Update"
        cancelText="Cancel"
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
        />
      </CustomModal>
    </AntdFlex>
  );
};

export default BasicDetailsComponent;
