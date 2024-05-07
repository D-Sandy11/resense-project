import React from "react";
import CustomModal from "@/shared/CustomModal";
import CustomListWithSearch from "@/shared/CustomListWithSearch";
import { AntdButton, AntdLayout, AntdFlex, AntdTypography, Typography } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import AcademicYearEditForm from "@/features/Settings/AcademicYear/components/AcacemicYearEditModal";
import AddAcademicYearEditModel from "@/features/Settings/AcademicYear/components/AddAcademicYearModal";
import academicDetails, { academicYears, columns } from "@/features/Settings/AcademicYear/utils";
import { AcademicProps } from "@/features/Settings/settings";
import { CustomTable } from "@/shared/CustomTable";

const AcademicYearsComponent: React.FC<AcademicProps> = ({
  handleButtonClick,
  handleYearClick,
  handleEditClick,
  isModalVisible,
  isEditModalVisible,
  formik,
}) => {
  return (
    <AntdLayout.Content>
      <AntdFlex justify="space-between">
        <AntdFlex vertical={true} align="left">
          <AntdTypography.Title level={4} style={{ margin: 0 }}>
            {translator("settings.academicYear.title")}
          </AntdTypography.Title>
        </AntdFlex>
        <AntdFlex vertical={true} align="right">
          <AntdButton type="primary" onClick={handleButtonClick}>
            {translator("settings.academicYear.academicYearButton")}
          </AntdButton>
        </AntdFlex>
      </AntdFlex>
      <AntdFlex gap="middle" justify="start">
        <AntdFlex vertical={true}>
          <CustomListWithSearch
            academicYears={academicYears}
            title={translator("settings.academicYear.addAcademicYear")}
            onYearClick={handleYearClick}
          />
        </AntdFlex>
        <AntdFlex vertical gap="middle">
          <Typography.Title level={5}>{translator("settings.academicYear.yearTitle")}</Typography.Title>
          <CustomTable isPagination={false} dataSource={academicDetails} columns={columns(handleEditClick)} />
        </AntdFlex>
      </AntdFlex>

      <CustomModal
        title={translator("settings.academicYear.editAcademicYears")}
        isOpen={isEditModalVisible}
        closable={false}
        footer={null}
        width={700}
        primaryButtonText="Update"
        cancelText="Cancel"
        handlePrimaryButtonClick={() => {}}
        handleOnCancel={handleEditClick}
      >
        <AcademicYearEditForm formik={formik} />
      </CustomModal>

      <CustomModal
        title={translator("settings.academicYear.addAcademicYear")}
        isOpen={isModalVisible}
        closable={false}
        footer={null}
        width={700}
        primaryButtonText="Update"
        cancelText="Cancel"
        handlePrimaryButtonClick={() => {}}
        handleOnCancel={handleButtonClick}
      >
        <AddAcademicYearEditModel formik={formik} />
      </CustomModal>
    </AntdLayout.Content>
  );
};

export default AcademicYearsComponent;
