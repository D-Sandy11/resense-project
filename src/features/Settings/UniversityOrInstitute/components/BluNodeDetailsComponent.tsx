import React from "react";
import { AntdDivider, AntdButton, Typography, AntdTooltip, AntdFlex } from "@/core/AntdWrappers";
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

const { Text, Title } = Typography;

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
      <AntdDivider />
      <AntdFlex vertical>
        <AntdFlex>
          <Title level={5}>{translator("settings.uniInstDetails.orgAndYear")}</Title>
        </AntdFlex>
        <AntdFlex justify="space-between">
          <AntdFlex style={{ flex: 1 }} vertical>
            <Text type="secondary">{translator("settings.uniInstDetails.orgId")}</Text>

            <Text>{bluNodeDetailsInitialValues.orgId}</Text>
          </AntdFlex>

          <AntdFlex style={{ flex: 1 }} vertical>
            <Text type="secondary">{translator("settings.uniInstDetails.startingYear")}</Text>

            <Text>{bluNodeDetailsInitialValues.startingYear}</Text>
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
      </AntdFlex>

      <AntdDivider />

      <AntdFlex vertical>
        <AntdFlex align="middle">
          <Title level={5}>{translator("settings.uniInstDetails.eduLevel")}</Title>
          <AntdTooltip title={translator("settings.uniInstDetails.toolTip")}>
            <InfoCircleOutlined />
          </AntdTooltip>
        </AntdFlex>

        <AntdFlex>
          <AntdFlex style={{ flex: 1 }} vertical>
            <Text type="secondary">{translator("settings.uniInstDetails.eduLevelOffer1")}</Text>

            <Text>{bluNodeDetailsInitialValues.eduLevelOffer1}</Text>
          </AntdFlex>
          <AntdFlex style={{ flex: 1 }} vertical>
            <Text type="secondary">{translator("settings.uniInstDetails.activeFrom")}</Text>

            <AntdFlex>
              <Text>{bluNodeDetailsInitialValues.activeFrom}</Text>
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
        </AntdFlex>
        <AntdFlex>
          <AntdFlex style={{ flex: 1 }} vertical>
            <Text type="secondary">{translator("settings.uniInstDetails.eduLevelOffer2")}</Text>

            <Text>{bluNodeDetailsInitialValues.eduLevelOffer2}</Text>
          </AntdFlex>
          <AntdFlex style={{ flex: 1 }} vertical>
            <Text type="secondary">{translator("settings.uniInstDetails.activeFrom")}</Text>
            <AntdFlex>
              <Text>{bluNodeDetailsInitialValues.activeFrom2}</Text>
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
        </AntdFlex>
      </AntdFlex>

      <AntdDivider />
      <AntdFlex vertical>
        <AntdFlex>
          <Title level={5}>{translator("settings.uniInstDetails.affiliationType")}</Title>
          <AntdTooltip title={translator("settings.uniInstDetails.toolTip")}>
            <InfoCircleOutlined />
          </AntdTooltip>
        </AntdFlex>

        <AntdFlex>
          <AntdFlex style={{ flex: 1 }} vertical>
            <Text type="secondary">{translator("settings.uniInstDetails.appAffiliationType1")}</Text>

            <Text>{bluNodeDetailsInitialValues.appAffiliationType1}</Text>
          </AntdFlex>
          <AntdFlex style={{ flex: 1 }} vertical>
            <Text type="secondary">{translator("settings.uniInstDetails.appAffiliationType2")}</Text>
            <Text>{bluNodeDetailsInitialValues.appAffiliationType2}</Text>
          </AntdFlex>
          <AntdFlex style={{ flex: 1 }} vertical>
            <Text type="secondary">{translator("settings.uniInstDetails.appAffiliationType3")}</Text>
            <Text>{bluNodeDetailsInitialValues.appAffiliationType3}</Text>
          </AntdFlex>
        </AntdFlex>
      </AntdFlex>

      <AntdDivider />

      <AntdFlex vertical>
        <AntdFlex>
          <Title level={5}>{translator("settings.uniInstDetails.subFaculty")}</Title>
          <AntdTooltip title={translator("settings.uniInstDetails.toolTip")}>
            <InfoCircleOutlined />
          </AntdTooltip>
        </AntdFlex>
        <AntdFlex>
          <CustomTable
            isPagination={false}
            dataSource={bluNodeDetailsInitialValues.subFacultyData}
            columns={subFacultyColumns}
          />
        </AntdFlex>
      </AntdFlex>

      <CustomModal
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
