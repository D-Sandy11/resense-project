import React from "react";

import { DiffOutlined, DownloadOutlined, ImportOutlined } from "@/core/AntdIconsWrappers";
import { AntdButton, AntdFlex, AntdTypography } from "@/core/AntdWrappers";

import translator from "@/i18n/translator";
import { CustomTable } from "@/shared/CustomTable";
import NewCustomModal from "@/shared/NewCustomModal";

import { minorQualificationColumns } from "@/features/Settings/AcademicMasters/MinorQualificationTitles/utils";
import { CREATE_FORM } from "@/features/Settings/AcademicMasters/MinorQualificationTitles/constants";
import MinorQualificationTitleModalBody from "@/features/Settings/AcademicMasters/MinorQualificationTitles/component/MinorQualificationTitleModalBody";

import { IMinorQualificationTitleBody } from "@/features/Settings/AcademicMasters/MinorQualificationTitles/MinorQualificationTitles";

const { Text } = AntdTypography;
const formName = CREATE_FORM;

const MinorQualificationTitleBody: React.FC<IMinorQualificationTitleBody> = ({
  toggleModalOpen,
  handleOnDownload,
  isModalOpen,
  handleOnCancel,
  form,
  qualificationList,
  handleEditQualification,
  handleRemoveQualification,
  handleAddQualification,
  handleFormSubmit,
  minorQualificationTitles,
}) => {
  return (
    <>
      <AntdFlex vertical gap="middle" className="flex-1 ovf-y p-1">
        <AntdFlex justify="space-between" align="center">
          <Text className="fs-5 fw-bold">{translator("settings.academicMasters.minorQualTitle.title")}</Text>
          <AntdButton onClick={toggleModalOpen} type="primary">
            {translator("settings.academicMasters.minorQualTitle.createButton")}
          </AntdButton>
        </AntdFlex>

        {/* Disabled buttons */}
        <AntdFlex justify="flex-end">
          <AntdButton type="link" disabled icon={<ImportOutlined />}>
            {translator("courseMaster.importData")}
          </AntdButton>
          <AntdButton type="link" disabled icon={<DiffOutlined />}>
            {translator("courseMaster.bulkEdit")}
          </AntdButton>
          <AntdButton
            className="rs-org-btn-icon"
            type="link"
            disabled
            icon={<DownloadOutlined />}
            onClick={handleOnDownload}
          >
            {translator("courseMaster.download")}
          </AntdButton>
        </AntdFlex>

        <AntdFlex className="flex-1 ovf-y">
          <CustomTable
            columns={minorQualificationColumns()}
            isPagination={false}
            dataSource={minorQualificationTitles}
          />
        </AntdFlex>

        {isModalOpen && (
          <NewCustomModal
            form={form}
            formName={formName}
            title={translator("settings.academicMasters.minorQualTitle.createTitle")}
            isOpen={isModalOpen}
            closable={false}
            centered={true}
            primaryButtonText={translator("settings.academicMasters.minorQualTitle.createB")}
            cancelText={translator("settings.boardOfStudies.cancelButton")}
            handleOnCancel={handleOnCancel}
            className="rs-org-modal rs-org-modal-md md scrollable-modal"
          >
            <MinorQualificationTitleModalBody
              form={form}
              formName={formName}
              handleFormSubmit={handleFormSubmit}
              qualificationList={qualificationList}
              handleAddQualification={handleAddQualification}
              handleEditQualification={handleEditQualification}
              handleRemoveQualification={handleRemoveQualification}
            />
          </NewCustomModal>
        )}
      </AntdFlex>
    </>
  );
};

export default MinorQualificationTitleBody;
