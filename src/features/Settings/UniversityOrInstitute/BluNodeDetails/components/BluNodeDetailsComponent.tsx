import React, { useState } from "react";

import { AntdDivider, AntdButton, Typography, AntdTooltip, AntdFlex, AntdRow, AntdCol } from "@/core/AntdWrappers";
import { EditOutlined, InfoCircleOutlined } from "@/core/AntdIconsWrappers";

import BluNodeDetailsEditPage from "@/features/Settings/UniversityOrInstitute/BluNodeDetails/components/BluNodeDetailsEditPage";
import CustomModal from "@/shared/CustomModal";
import { CustomTable } from "@/shared/CustomTable";
import CustomAsteriskMark from "@/shared/CustomAsteriskMark";

import { subFacultyColumns, bluNodeDetailsModifier } from "@/features/Settings/UniversityOrInstitute/utils";
import translator from "@/i18n/translator";

import {
  IBasicDetailsOrganizationValues,
  IEduLevelItem,
  IBluNodeDetailsProps,
} from "@/features/Settings/UniversityOrInstitute/universityOrInstitute";

import { themeConfig } from "@/ThemeConfig";

const { Text } = Typography;

type TItemType = IEduLevelItem | IBasicDetailsOrganizationValues;

const BluNodeDetailsComponent: React.FC<IBluNodeDetailsProps> = ({
  isModalVisible,
  modalIdentifier,
  handleModalIdentifier,
  toggleModal,
  formik,
  handleFormSubmit,
  bluNodeDetailsInitialValues,
  academicYearsData,
}) => {
  const [selectedItem, setSelectedItem] = useState<null | IEduLevelItem | typeof bluNodeDetailsInitialValues>(null);

  const handleEditClick = (item: TItemType, modifier: string) => {
    setSelectedItem(item);
    toggleModal();
    handleModalIdentifier(modifier);
  };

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
                <CustomAsteriskMark value={translator("settings.uniInstDetails.orgId")} />
                <Text className="fs-4 form-text">{bluNodeDetailsInitialValues.orgId}</Text>
              </AntdFlex>
            </AntdCol>
            <AntdCol span={8}>
              <AntdFlex vertical gap="small">
                <CustomAsteriskMark value={translator("settings.uniInstDetails.startingYear")} />
                <AntdFlex gap="small">
                  <Text className="fs-4 form-text">{bluNodeDetailsInitialValues.startingYear}</Text>
                  <AntdButton
                    type="text"
                    icon={<EditOutlined />}
                    onClick={() => handleEditClick(bluNodeDetailsInitialValues, bluNodeDetailsModifier.StartingYear)}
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
            {bluNodeDetailsInitialValues?.edu_level?.map((data: IEduLevelItem, index: number) => (
              <AntdRow gutter={[20, 20]} key={index}>
                <AntdCol span={8}>
                  <AntdFlex vertical gap="small">
                    <CustomAsteriskMark value={translator("settings.uniInstDetails.eduLevelOffer")} />
                    <Text className="fs-4 form-text">{data.attributes.edu_level}</Text>
                  </AntdFlex>
                </AntdCol>
                <AntdCol span={8}>
                  <AntdFlex vertical gap="small">
                    <CustomAsteriskMark value={translator("settings.uniInstDetails.activeFrom")} />
                    <AntdFlex gap="small">
                      <Text className="fs-4 form-text">{data.attributes.active_from}</Text>
                      <AntdButton
                        type="text"
                        icon={<EditOutlined />}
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
        <AntdFlex vertical gap={12} className="px-2">
          <AntdFlex gap={12}>
            <Text className="fs-5 fw-medium">{translator("settings.uniInstDetails.affiliationType")}</Text>
            <AntdTooltip title={translator("settings.uniInstDetails.toolTip")}>
              <InfoCircleOutlined style={{ color: themeConfig.token.secondaryGrey }} />
            </AntdTooltip>
          </AntdFlex>

          {bluNodeDetailsInitialValues?.affiliation_types?.map((affiliationType: string, index: number) => (
            <AntdRow gutter={[20, 20]} key={index}>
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
