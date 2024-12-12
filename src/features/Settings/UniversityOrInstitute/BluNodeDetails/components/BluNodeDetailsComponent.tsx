import React from "react";

import { AntdDivider, AntdButton, Typography, AntdTooltip, AntdFlex, AntdRow, AntdCol } from "@/core/AntdWrappers";
import { InfoCircleOutlined } from "@/core/AntdIconsWrappers";

import BluNodeDetailsEditPage from "@/features/Settings/UniversityOrInstitute/BluNodeDetails/components/BluNodeDetailsEditPage";
import CustomModal from "@/shared/CustomModal";
import { CustomTable } from "@/shared/CustomTable";

import { subFacultyColumns, bluNodeDetailsModifier } from "@/features/Settings/UniversityOrInstitute/utils";
import translator from "@/i18n/translator";

import { IEduLevelItem, IBluNodeDetailsProps } from "@/features/Settings/UniversityOrInstitute/universityOrInstitute";

import { themeConfig } from "@/ThemeConfig";
import { UNIVERSITY } from "@/features/Settings/constants";
import { EDIT } from "@/assets/all-svg";
import HTMLReactParser from "html-react-parser/lib/index";

const { Text } = Typography;

const BluNodeDetailsComponent: React.FC<IBluNodeDetailsProps> = ({
  isModalVisible,
  modalIdentifier,
  toggleModal,
  formik,
  handleFormSubmit,
  bluNodeDetailsInitialValues,
  academicYearsData,
  handleEditClick,
  selectedItem,
  organisation_type,
}) => {
  return (
    <AntdFlex vertical>
      <AntdFlex vertical justify="flex-start" className="py-1.5 px-2.5">
        <AntdFlex vertical gap={12}>
          <AntdFlex>
            <Text className="fs-5 fw-medium">
              {organisation_type == UNIVERSITY
                ? translator("settings.uniInstDetails.uniAndYear")
                : translator("settings.uniInstDetails.instAndYear")}
            </Text>
          </AntdFlex>
          <AntdRow gutter={[20, 20]} className="pl-1">
            <AntdCol span={8}>
              <AntdFlex vertical gap="small">
                <Text className="fs-3 form-label-text">
                  {organisation_type == UNIVERSITY
                    ? translator("settings.uniInstDetails.uniId")
                    : translator("settings.uniInstDetails.instId")}
                </Text>
                <Text className="fs-4 form-text">{bluNodeDetailsInitialValues.orgId}</Text>
              </AntdFlex>
            </AntdCol>
            <AntdCol span={8}>
              <AntdFlex vertical gap="small">
                <Text className="fs-3 form-label-text">{translator("settings.uniInstDetails.startingYear")}</Text>
                <AntdFlex gap="small">
                  <Text className="fs-4 form-text">{bluNodeDetailsInitialValues.startingYear}</Text>
                  <AntdButton
                    className="icon-span"
                    type="text"
                    icon={HTMLReactParser(EDIT)}
                    onClick={() => handleEditClick(bluNodeDetailsInitialValues, bluNodeDetailsModifier.StartingYear)}
                  />
                </AntdFlex>
              </AntdFlex>
            </AntdCol>
          </AntdRow>
        </AntdFlex>
        <AntdDivider />
        <AntdFlex vertical gap={12}>
          <AntdFlex gap={12}>
            <Text className="fs-5 fw-medium">{translator("settings.uniInstDetails.eduLevel")}</Text>
            <AntdTooltip title={translator("settings.uniInstDetails.toolTip")}>
              <InfoCircleOutlined style={{ color: themeConfig.token.secondaryGrey }} />
            </AntdTooltip>
          </AntdFlex>
          <AntdFlex gap={20} vertical className="pl-1">
            {bluNodeDetailsInitialValues?.edu_level?.map((data: IEduLevelItem, index: number) => (
              <AntdRow gutter={[20, 20]} key={index}>
                <AntdCol span={8}>
                  <AntdFlex vertical gap="small">
                    <Text className="fs-3 form-label-text">{translator("settings.uniInstDetails.eduLevelOffer")}</Text>
                    <Text className="fs-4 form-text">{data.attributes.label}</Text>
                  </AntdFlex>
                </AntdCol>
                <AntdCol span={8}>
                  <AntdFlex vertical gap="small">
                    <Text className="fs-3 form-label-text">{translator("settings.uniInstDetails.activeFrom")}</Text>
                    <AntdFlex gap="small">
                      <Text className="fs-4 form-text">{data.attributes.active_from}</Text>
                      <AntdButton
                        className="icon-span"
                        type="text"
                        icon={HTMLReactParser(EDIT)}
                        onClick={() => handleEditClick(data, bluNodeDetailsModifier.EduLevelOffer)}
                      />
                    </AntdFlex>
                  </AntdFlex>
                </AntdCol>
              </AntdRow>
            ))}
          </AntdFlex>
        </AntdFlex>
        <AntdDivider />

        {organisation_type !== UNIVERSITY && (
          <>
            <AntdFlex vertical gap={12}>
              <AntdFlex gap={12}>
                <Text className="fs-5 fw-medium">{translator("settings.uniInstDetails.affiliationType")}</Text>
                <AntdTooltip title={translator("settings.uniInstDetails.toolTip")}>
                  <InfoCircleOutlined style={{ color: themeConfig.token.secondaryGrey }} />
                </AntdTooltip>
              </AntdFlex>

              {bluNodeDetailsInitialValues?.affiliation_types?.map((affiliationType: string, index: number) => (
                <AntdRow gutter={[20, 20]} key={index} className="pl-1">
                  <AntdCol span={8}>
                    <AntdFlex vertical gap="small">
                      <Text className="fs-3 form-label-text">
                        {translator("settings.uniInstDetails.appAffiliationType")} {index + 1}
                      </Text>
                      <Text className="fs-4 form-text">{affiliationType}</Text>
                    </AntdFlex>
                  </AntdCol>
                </AntdRow>
              ))}
            </AntdFlex>
            <AntdDivider />
          </>
        )}

        <AntdFlex vertical gap={12}>
          <AntdFlex gap={12}>
            <Text className="fs-5 fw-medium">{translator("settings.uniInstDetails.subFaculty")}</Text>
            <AntdTooltip title={translator("settings.uniInstDetails.toolTip")}>
              <InfoCircleOutlined style={{ color: themeConfig.token.secondaryGrey }} />
            </AntdTooltip>
          </AntdFlex>
          <AntdFlex className="pl-1">
            <AntdRow gutter={[20, 20]} className="wp100">
              <AntdCol span={12}>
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

      {isModalVisible && (
        <CustomModal
          className="rs-org-modal rs-org-modal-sm"
          title={
            modalIdentifier === bluNodeDetailsModifier.StartingYear
              ? translator("settings.uniInstDetails.editStartingAcademicYear")
              : translator("settings.uniInstDetails.editEducationLevelDetails")
          }
          isOpen={isModalVisible}
          footer={null}
          width={700}
          closable={false}
          primaryButtonText={translator("settings.uniInstDetails.update")}
          cancelText={translator("settings.uniInstDetails.cancel")}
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
            selectedItem={selectedItem}
            academicYearsData={academicYearsData}
          />
        </CustomModal>
      )}
    </AntdFlex>
  );
};

export default BluNodeDetailsComponent;
