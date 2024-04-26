import React, { useState } from "react";
import { AntdFlex, Typography, AntdDivider, AntdButton, AntdImage } from "@/core/AntdWrappers";
import { EditOutlined } from "@/core/AntdIconsWrappers";

import translator from "@/i18n/translator";

import orgIcon from "@/assets/images/logo.png";
import { useFormik } from "formik";
import { basicDetailsInitialValues, validationSchemas } from "@/features/Settings/utils";
import CustomModal from "@/shared/CustomModal";
import BasicDetailsEditModal from "./BasicDetailsEditModal";

const { Text, Title } = Typography;

const BasicDetailsComponent: React.FC = () => {
  const [isBasicDetailsEditModalVisible, setIsBasicDetailsEditModalVisible] = useState(false);

  const showEditModal = () => {
    setIsBasicDetailsEditModalVisible(true);
  };

  const formik = useFormik({
    initialValues: basicDetailsInitialValues,
    validationSchema: validationSchemas,
    onSubmit: (values, { setSubmitting }) => {
      //Remove is console after API implementation.
      console.log("Form submitted with values:", values);
      setSubmitting(false);
    },
  });

  const handleFormSubmit = () => {
    formik.handleSubmit();
  };

  return (
    <AntdFlex vertical>
      <AntdFlex justify="space-between">
        <AntdFlex>
          <AntdButton type="default" icon={<EditOutlined />} onClick={showEditModal}>
            {translator("settings.uniInstDetails.edit")}
          </AntdButton>
        </AntdFlex>
      </AntdFlex>
      <AntdFlex vertical justify="flex-start">
        <AntdDivider />
        <AntdFlex vertical gap="large">
          <AntdFlex>
            <Title level={5}>{translator("settings.uniInstDetails.name")}</Title>
          </AntdFlex>

          <AntdFlex vertical>
            <Text type="secondary">{translator("settings.uniInstDetails.uniInstName")}</Text>
            <div>
              <Text>{basicDetailsInitialValues.uniInstName}</Text>
            </div>
          </AntdFlex>

          <AntdFlex vertical>
            <Text type="secondary">{translator("settings.uniInstDetails.displayName")}</Text>
            <div>
              <Text>{basicDetailsInitialValues.displayName}</Text>
            </div>
          </AntdFlex>
        </AntdFlex>

        <AntdDivider />

        <AntdFlex vertical gap="large">
          <AntdFlex>
            <Title level={5}>{translator("settings.uniInstDetails.address")}</Title>
          </AntdFlex>

          <AntdFlex justify="space-between" wrap="wrap">
            <AntdFlex vertical>
              <Text type="secondary">{translator("settings.uniInstDetails.address")}</Text>
              <div>
                <Text>{basicDetailsInitialValues.addressLine1}</Text>
              </div>
              <div>
                <Text>{basicDetailsInitialValues.addressLine2}</Text>
              </div>
            </AntdFlex>

            <AntdFlex vertical>
              <Text type="secondary">{translator("settings.uniInstDetails.city")}</Text>
              <div>
                <Text>{basicDetailsInitialValues.city}</Text>
              </div>
            </AntdFlex>

            <AntdFlex vertical>
              <Text type="secondary">{translator("settings.uniInstDetails.pincode")}</Text>
              <div>
                <Text>{basicDetailsInitialValues.pincode}</Text>
              </div>
            </AntdFlex>
            <AntdFlex vertical>
              <Text type="secondary">{translator("settings.uniInstDetails.country")}</Text>
              <div>
                <Text>{basicDetailsInitialValues.country}</Text>
              </div>
            </AntdFlex>
            <AntdFlex vertical>
              <Text type="secondary">{translator("settings.uniInstDetails.state")}</Text>
              <div>
                <Text>{basicDetailsInitialValues.state}</Text>
              </div>
            </AntdFlex>
          </AntdFlex>
        </AntdFlex>

        <AntdDivider />

        <AntdFlex vertical>
          <AntdFlex>
            <Title level={5}>{translator("settings.uniInstDetails.contact")}</Title>
          </AntdFlex>

          <AntdFlex gap="large">
            <AntdFlex vertical>
              <Text type="secondary">{translator("settings.uniInstDetails.emailId")}</Text>
              <div>
                <Text>{basicDetailsInitialValues.emailId}</Text>
              </div>
            </AntdFlex>

            <AntdFlex vertical>
              <Text type="secondary">{translator("settings.uniInstDetails.contactNumber")}</Text>
              <div>
                <Text>{basicDetailsInitialValues.contactNumber}</Text>
              </div>
            </AntdFlex>
          </AntdFlex>
        </AntdFlex>

        <AntdDivider />

        <AntdFlex vertical>
          <AntdFlex>
            <Title level={5}>{translator("settings.uniInstDetails.establishment")}</Title>
          </AntdFlex>
          <AntdFlex vertical>
            <Text type="secondary">{translator("settings.uniInstDetails.establishmentAndComm")}</Text>
            <div>
              <Text>2019-2020</Text>
            </div>
          </AntdFlex>
        </AntdFlex>

        <AntdDivider />

        <AntdFlex vertical>
          <AntdFlex>
            <Title level={5}>{translator("settings.uniInstDetails.orgLogo")}</Title>
          </AntdFlex>
          <AntdFlex>
            <AntdImage width={100} src={orgIcon} />
          </AntdFlex>
        </AntdFlex>
      </AntdFlex>

      <CustomModal
        title={translator("settings.uniInstDetails.editUniInstDetails")}
        isOpen={isBasicDetailsEditModalVisible}
        closable={false}
        footer={null}
        width={1000}
        primaryButtonText="Update"
        secondaryButtonText="?"
        cancelText="Cancel"
        handlePrimaryButtonClick={handleFormSubmit}
        handleSecondaryButtonClick={() => {
          "?";
        }}
        setIsModalVisible={setIsBasicDetailsEditModalVisible}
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
