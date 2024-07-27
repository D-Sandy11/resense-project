import React from "react";

import { AntdButton, AntdFlex, Typography } from "@/core/AntdWrappers";

import { CustomTable } from "@/shared/CustomTable";
import CustomModal from "@/shared/CustomModal";
import CustomListWithSearch from "@/shared/CustomListWithSearch";
import AddAcademicYearEditModel from "@/features/Settings/AcademicYear/components/AddAcademicYearModal";

import translator from "@/i18n/translator";
import { columns } from "@/features/Settings/AcademicYear/utils";

import { IAcademicProps } from "@/features/Settings/AcademicYear/academicYear";

const { Title } = Typography;

const AcademicYearsComponent: React.FC<IAcademicProps> = ({
  handleButtonClick,
  handleYearClick,
  isModalVisible,
  addFormik,
  dropDown,
  year,
  academicYearList,
  onAcademicYearChange,
  autoFilledValuesData,
  selectedAcademicYearFromList,
  autoFetchDates,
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
              year={year}
              title={translator("settings.academicYear.addAcademicYear")}
              onYearClick={handleYearClick}
            />
          </AntdFlex>
          <AntdFlex vertical gap="middle" className="flex-1 ovf-y">
            <CustomTable
              className="table-with-heading"
              isPagination={false}
              dataSource={academicYearList}
              columns={columns()}
              tableTitle={selectedAcademicYearFromList}
            />
          </AntdFlex>
        </AntdFlex>
      </AntdFlex>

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
            isPrimaryButtonDisabled={!(addFormik.isValid && addFormik.dirty)}
            handlePrimaryButtonClick={() => addFormik.handleSubmit()}
            handleOnCancel={handleButtonClick}
            className="rs-org-modal rs-org-modal-md"
          >
            <AddAcademicYearEditModel
              values={addFormik.values}
              errors={addFormik.errors}
              setFieldValue={addFormik.setFieldValue}
              dropDown={dropDown}
              onAcademicYearChange={onAcademicYearChange}
              autoFilledValuesData={autoFilledValuesData}
              autoFetchDates={autoFetchDates}
            />
          </CustomModal>
        </>
      )}
    </AntdFlex>
  );
};

export default AcademicYearsComponent;
