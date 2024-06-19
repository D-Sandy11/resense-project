import React from "react";
import { AntdDivider, AntdButton, Typography, AntdTooltip, AntdFlex, AntdRow, AntdCol } from "@/core/AntdWrappers";
import { EditOutlined, InfoCircleOutlined } from "@/core/AntdIconsWrappers";

import {
  subFacultyColumns,
  bluNodeDetailsInitialValues,
  bluNodeDetailsModifier,
} from "@/features/Settings/UniversityOrInstitute/utils";
import BluNodeDetailsEditPage from "@/features/Settings/UniversityOrInstitute/components/BluNodeDetailsEditPage";

import translator from "@/i18n/translator";
import CustomModal from "@/shared/CustomModal";
import { CustomTable } from "@/shared/CustomTable";
import { IbluNodeDetailsProps } from "../universityOrInstitute";
import { themeConfig } from "@/ThemeConfig";

const { Text } = Typography;

const BluNodeDetailsComponent: React.FC<IbluNodeDetailsProps> = ({
  isModalVisible,
  modalIdentifier,
  handleModalIdentifier,
  toggleModal,
  formik,
  handleFormSubmit,
}) => {
  return (
    <AntdFlex vertical>
      <AntdFlex vertical justify="flex-start" className="py-1.5">
        <AntdFlex vertical gap={12} className="px-2">
          <AntdFlex>
            <Text className="fs-5 fw-medium">{translator("settings.uniInstDetails.orgAndYear")}</Text>
          </AntdFlex>
          <AntdRow gutter={[20, 20]}>
            <AntdCol span={8}>
              <AntdFlex vertical gap="small">
                <Text className="fs-3 form-label-text">
                  {translator("settings.uniInstDetails.orgId")} <span className="error-message fs-2">*</span>
                </Text>

                <Text className="fs-4 form-text">{bluNodeDetailsInitialValues.orgId}</Text>
              </AntdFlex>
            </AntdCol>
            <AntdCol span={8}>
              <AntdFlex vertical gap="small">
                <Text className="fs-3 form-label-text">
                  {translator("settings.uniInstDetails.startingYear")} <span className="error-message fs-2">*</span>
                </Text>
                <AntdFlex gap="small">
                  <Text className="fs-4 form-text">{bluNodeDetailsInitialValues.startingYear}</Text>
                  <AntdButton
                    type="text"
                    icon={<EditOutlined />}
                    onClick={() => {
                      toggleModal();
                      handleModalIdentifier(bluNodeDetailsModifier.StartingYear);
                    }}
                  />
                </AntdFlex>
              </AntdFlex>
            </AntdCol>
          </AntdRow>
        </AntdFlex>
        <AntdDivider />
        <AntdFlex vertical gap={12} className="px-2">
          <AntdFlex gap={12}>
            <Text className="fs-5 fw-medium">{translator("settings.uniInstDetails.eduLevel")}</Text>
            <AntdTooltip title={translator("settings.uniInstDetails.toolTip")}>
              <InfoCircleOutlined style={{ color: themeConfig.token.secondaryGrey }} />
            </AntdTooltip>
          </AntdFlex>
          <AntdFlex gap={20} vertical>
            <AntdRow gutter={[20, 20]}>
              <AntdCol span={8}>
                <AntdFlex vertical gap="small">
                  <Text className="fs-3 form-label-text">
                    {translator("settings.uniInstDetails.eduLevelOffer1")} <span className="error-message fs-2">*</span>
                  </Text>
                  <Text className="fs-4 form-text">{bluNodeDetailsInitialValues.eduLevelOffer1}</Text>
                </AntdFlex>
              </AntdCol>
              <AntdCol span={8}>
                <AntdFlex vertical gap="small">
                  <Text className="fs-3 form-label-text">
                    {translator("settings.uniInstDetails.activeFrom")} <span className="error-message fs-2">*</span>
                  </Text>
                  <AntdFlex gap="small">
                    <Text className="fs-4 form-text">{bluNodeDetailsInitialValues.activeFrom}</Text>
                    <AntdButton
                      type="text"
                      icon={<EditOutlined />}
                      onClick={() => {
                        toggleModal();
                        handleModalIdentifier(bluNodeDetailsModifier.EduLevelOffer1);
                      }}
                    />
                  </AntdFlex>
                </AntdFlex>
              </AntdCol>
            </AntdRow>
            <AntdRow gutter={[20, 20]}>
              <AntdCol span={8}>
                <AntdFlex vertical gap="small">
                  <Text className="fs-3 form-label-text">
                    {translator("settings.uniInstDetails.eduLevelOffer2")} <span className="error-message fs-2">*</span>
                  </Text>
                  <Text className="fs-4 form-text">{bluNodeDetailsInitialValues.eduLevelOffer2}</Text>
                </AntdFlex>
              </AntdCol>
              <AntdCol span={8}>
                <AntdFlex vertical gap="small">
                  <Text className="fs-3 form-label-text">
                    {translator("settings.uniInstDetails.activeFrom")} <span className="error-message fs-2">*</span>
                  </Text>
                  <AntdFlex gap="small">
                    <Text className="fs-4 form-text">{bluNodeDetailsInitialValues.activeFrom2}</Text>
                    <AntdButton
                      type="text"
                      icon={<EditOutlined />}
                      onClick={() => {
                        toggleModal();
                        handleModalIdentifier(bluNodeDetailsModifier.EduLevelOffer2);
                      }}
                    />
                  </AntdFlex>
                </AntdFlex>
              </AntdCol>
            </AntdRow>
          </AntdFlex>
        </AntdFlex>
        <AntdDivider />
        <AntdFlex vertical gap={12} className="px-2">
          <AntdFlex gap={12}>
            <Text className="fs-5 fw-medium">{translator("settings.uniInstDetails.affiliationType")}</Text>
            <AntdTooltip title={translator("settings.uniInstDetails.toolTip")}>
              <InfoCircleOutlined style={{ color: themeConfig.token.secondaryGrey }} />
            </AntdTooltip>
          </AntdFlex>
          <AntdRow gutter={[20, 20]}>
            <AntdCol span={8}>
              <AntdFlex vertical gap="small">
                <Text className="fs-3 form-label-text">
                  {translator("settings.uniInstDetails.appAffiliationType1")}
                </Text>
                <Text className="fs-4 form-text">{bluNodeDetailsInitialValues.appAffiliationType1}</Text>
              </AntdFlex>
            </AntdCol>
            <AntdCol span={8}>
              <AntdFlex vertical gap="small">
                <Text className="fs-3 form-label-text">
                  {translator("settings.uniInstDetails.appAffiliationType2")}
                </Text>
                <Text className="fs-4 form-text">{bluNodeDetailsInitialValues.appAffiliationType2}</Text>
              </AntdFlex>
            </AntdCol>
            <AntdCol span={8}>
              <AntdFlex vertical gap="small">
                <Text className="fs-3 form-label-text">
                  {translator("settings.uniInstDetails.appAffiliationType3")}
                </Text>
                <Text className="fs-4 form-text">{bluNodeDetailsInitialValues.appAffiliationType3}</Text>
              </AntdFlex>
            </AntdCol>
          </AntdRow>
        </AntdFlex>
        <AntdDivider />
        <AntdFlex vertical gap={12} className="px-2">
          <AntdFlex gap={12}>
            <Text className="fs-5 fw-medium">{translator("settings.uniInstDetails.subFaculty")}</Text>
            <AntdTooltip title={translator("settings.uniInstDetails.toolTip")}>
              <InfoCircleOutlined style={{ color: themeConfig.token.secondaryGrey }} />
            </AntdTooltip>
          </AntdFlex>
          <AntdFlex>
            <AntdRow gutter={[20, 20]} className="wp100">
              <AntdCol span={8}>
                <CustomTable
                  className="rs-org-table rs-org-small-table"
                  isPagination={false}
                  dataSource={bluNodeDetailsInitialValues.subFacultyData}
                  columns={subFacultyColumns}
                />
              </AntdCol>
            </AntdRow>
          </AntdFlex>
        </AntdFlex>
      </AntdFlex>
      <CustomModal
        className="rs-org-modal rs-org-modal-md"
        title={
          modalIdentifier === bluNodeDetailsModifier.StartingYear
            ? translator("settings.uniInstDetails.editStartingAcademicYear")
            : translator("settings.uniInstDetails.editEducationLevelDetails")
        }
        isOpen={isModalVisible}
        footer={null}
        width={700}
        closable={false}
        primaryButtonText="Update"
        cancelText="Cancel"
        handlePrimaryButtonClick={handleFormSubmit}
        handleOnCancel={toggleModal}
      >
        <BluNodeDetailsEditPage
          setFieldValue={formik.setFieldValue}
          values={formik.values}
          errors={formik.errors}
          touched={formik.touched}
          contentTitle={
            modalIdentifier === bluNodeDetailsModifier.StartingYear
              ? translator("settings.uniInstDetails.editStartingAcademicYear")
              : translator("settings.uniInstDetails.eduLevelOffer")
          }
          modalIdentifier={modalIdentifier}
        />
      </CustomModal>
    </AntdFlex>
  );
};

export default BluNodeDetailsComponent;
