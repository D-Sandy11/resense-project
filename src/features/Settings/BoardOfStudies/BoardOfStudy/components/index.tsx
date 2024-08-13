import React from "react";

import BoardOfStudiesModalBody from "@/features/Settings/BoardOfStudies/BoardOfStudy/components/BoardOfStudiesModalBody";

import { AntdButton, AntdFlex, Typography } from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";
import translator from "@/i18n/translator";
import NewCustomModal from "@/shared/NewCustomModal";

import { boardOfStudiesColumns, initialValue } from "@/features/Settings/BoardOfStudies/BoardOfStudy/utils";

import { IBoardOfStudiesComponentProps } from "@/features/Settings/BoardOfStudies/BoardOfStudies";
import { CREATE_FORM } from "@/features/Settings/BoardOfStudies/BoardOfStudy/constant";

const { Text } = Typography;
const formName = CREATE_FORM;

const BoardOfStudiesComponent: React.FC<IBoardOfStudiesComponentProps> = ({
  form,
  isModalOpen,
  dataSource,
  toggleModalOpen,
  handleOnCancel,
  facultyData,
  subFacultyData,
  handleFacultyChange,
  handleFormSubmit,
}) => {
  return (
    <AntdFlex vertical className="flex-1 ovf-y p-1" gap="middle">
      <AntdFlex justify="space-between" align="center">
        <Text className="fs-5 fw-bold">{translator("settings.boardOfStudies.bos")}</Text>

        <AntdButton type="primary" onClick={toggleModalOpen}>
          {translator("settings.boardOfStudies.modalTitle.create")}
        </AntdButton>
      </AntdFlex>

      <AntdFlex className="flex-1 ovf-y">
        <CustomTable isPagination={false} dataSource={dataSource} columns={boardOfStudiesColumns()} />
      </AntdFlex>

      <NewCustomModal
        form={form}
        formName={formName}
        title={translator("settings.boardOfStudies.modalTitle.create")}
        isOpen={isModalOpen}
        closable={false}
        footer={null}
        primaryButtonText={translator("settings.boardOfStudies.createButton")}
        cancelText={translator("settings.boardOfStudies.cancelButton")}
        handleOnCancel={handleOnCancel}
        className="rs-org-modal rs-org-modal-md"
      >
        <BoardOfStudiesModalBody
          formName={formName}
          form={form}
          isDeleteAction={false}
          facultyData={facultyData}
          subFacultyData={subFacultyData}
          handleFacultyChange={handleFacultyChange}
          handleFormSubmit={handleFormSubmit}
          initialValues={initialValue}
        />
      </NewCustomModal>
    </AntdFlex>
  );
};

export default BoardOfStudiesComponent;
