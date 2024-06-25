import React from "react";
import CustomModal from "@/shared/CustomModal";
import CustomListWithSearch from "@/shared/CustomListWithSearch";
import { AntdButton, AntdFlex, Typography } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import AcademicYearEditForm from "@/features/Settings/AcademicYear/components/AcacemicYearEditModal";
import AddAcademicYearEditModel from "@/features/Settings/AcademicYear/components/AddAcademicYearModal";
import academicDetails, { academicYears, columns } from "@/features/Settings/AcademicYear/utils";
import { AcademicProps } from "@/features/Settings/settings";
import { CustomTable } from "@/shared/CustomTable";
const { Title } = Typography;

const AcademicYearsComponent: React.FC<AcademicProps> = ({
  handleButtonClick,
  handleYearClick,
  handleEditClick,
  isModalVisible,
  isEditModalVisible,
  formik,
}) => {
  return (
    <AntdFlex vertical gap={16} className="flex-1 ovf-y">
      <AntdFlex justify="space-between" className="rs-sub-page-head">
        <Title level={5} className="fw-bold">
          {translator("settings.academicYear.title")}
        </Title>
        <AntdFlex>
          <AntdButton type="primary" onClick={handleButtonClick}>
            {translator("settings.academicYear.academicYearButton")}
          </AntdButton>
        </AntdFlex>
      </AntdFlex>
      <AntdFlex className="flex-1 ovf-y flex-column">
        <AntdFlex className="flex-1 ovf-y" gap={12}>
          <AntdFlex vertical={true} className="ovf-y">
            <CustomListWithSearch
              academicYears={academicYears}
              title={translator("settings.academicYear.addAcademicYear")}
              onYearClick={handleYearClick}
            />
          </AntdFlex>
          <AntdFlex vertical gap="middle" className="flex-1 ovf-y">
            <CustomTable
              className="table-with-heading"
              isPagination={false}
              dataSource={academicDetails}
              columns={columns(handleEditClick)}
              tableTitle={translator("settings.academicYear.yearTitle")}
            />
          </AntdFlex>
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
        className="rs-org-modal rs-org-modal-md"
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
        className="rs-org-modal rs-org-modal-md"
      >
        <AddAcademicYearEditModel formik={formik} />
      </CustomModal>
    </AntdFlex>
  );
};

export default AcademicYearsComponent;
