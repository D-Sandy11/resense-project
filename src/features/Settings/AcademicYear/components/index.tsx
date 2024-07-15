import React from "react";
import CustomModal from "@/shared/CustomModal";
import CustomListWithSearch from "@/shared/CustomListWithSearch";
import { AntdButton, AntdFlex, Typography } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";
import AcademicYearEditForm from "@/features/Settings/AcademicYear/components/AcacemicYearEditModal";
import AddAcademicYearEditModel from "@/features/Settings/AcademicYear/components/AddAcademicYearModal";
import { columns } from "@/features/Settings/AcademicYear/utils";
import { AcademicProps } from "@/features/Settings/AcademicYear/academicYear";
import { CustomTable } from "@/shared/CustomTable";

const { Title } = Typography;

const AcademicYearsComponent: React.FC<AcademicProps> = ({
  handleButtonClick,
  handleYearClick,
  handleEditClick,
  isModalVisible,
  isEditModalVisible,
  addFormik,
  editFormik,
  dropDown,
  year,
  academicYearList,
  onAcademicYearChange,
  autoFilledValuesData,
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
        <AntdFlex>
          <AntdFlex vertical={true}>
            <CustomListWithSearch
              year={year}
              title={translator("settings.academicYear.addAcademicYear")}
              onYearClick={handleYearClick}
            />
          </AntdFlex>
          <AntdFlex vertical gap="middle">
            <Typography.Title level={5}>{translator("settings.academicYear.yearTitle")}</Typography.Title>
            <CustomTable isPagination={false} dataSource={academicYearList} columns={columns()} />
          </AntdFlex>
        </AntdFlex>
      </AntdFlex>

      {/* <CustomModal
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
        <AcademicYearEditForm
          values={editFormik.values}
          errors={editFormik.errors}
          setFieldValue={editFormik.setFieldValue}
          touched={editFormik.touched}
        />
      </CustomModal> */}

      {isModalVisible && (
        <>
          <CustomModal
            title={translator("settings.academicYear.addAcademicYear")}
            isOpen={isModalVisible}
            closable={false}
            footer={null}
            width={700}
            primaryButtonText="Add"
            cancelText="Cancel"
            handlePrimaryButtonClick={() => addFormik.handleSubmit()}
            handleOnCancel={handleButtonClick}
          >
            <AddAcademicYearEditModel
              values={addFormik.values}
              errors={addFormik.errors}
              setFieldValue={addFormik.setFieldValue}
              dropDown={dropDown}
              onAcademicYearChange={onAcademicYearChange}
              autoFilledValuesData={autoFilledValuesData}
            />
          </CustomModal>
        </>
      )}
    </AntdFlex>
  );
};

export default AcademicYearsComponent;
