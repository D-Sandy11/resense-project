import React from "react";

import DifficultyLevelModalBody from "@/features/Academics/QuestionBank/DifficultyLevel/components/DifficultyLevelModalBody.tsx";

import { AntdButton, AntdFlex, AntdTypography } from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";
import NewCustomModal from "@/shared/NewCustomModal";
import translator from "@/i18n/translator";
import { ArrowLeftOutlined } from "@/core/AntdIconsWrappers";

import { difficultyLevelColumns, difficultyLevelnitialValue } from "@/features/Academics/QuestionBank/utils.tsx";

import { IDifficultyLevelComponenet } from "@/features/Academics/QuestionBank/QuestionBank";
import { DIFFICULTY_LEVEL_FORM } from "@/features/Academics/QuestionBank/constant.ts";

const { Text } = AntdTypography;

const DifficultyLevelComponenet: React.FC<IDifficultyLevelComponenet> = ({
  dataSource,
  isModalOpen,
  toggleModalOpen,
  handleOnCancel,
  isLoading,
  handleOnSubmit,
  form,
  handleArrowClick,
}) => {
  return (
    <AntdFlex vertical gap="middle" className="flex-1 ovf-y p-1">
      <AntdFlex justify="space-between" align="center">
        <Text className="fs-5 fw-bold">
          {" "}
          <ArrowLeftOutlined onClick={handleArrowClick} className="rs-user-arrowicon mr-0.5 fs-5" />
          {translator("questionBank.difficultyLevels.title")}
        </Text>
        <AntdButton onClick={toggleModalOpen} type="primary">
          {translator("questionBank.difficultyLevels.add")}
        </AntdButton>
      </AntdFlex>

      <AntdFlex className="flex-1 ovf-y">
        <CustomTable
          scroll={{ x: true, y: "true" }}
          dataSource={dataSource}
          columns={difficultyLevelColumns()}
          isPagination={false}
          isLoading={isLoading}
          className="wp100"
        />
      </AntdFlex>
      <NewCustomModal
        form={form}
        formName={DIFFICULTY_LEVEL_FORM}
        title={translator("questionBank.difficultyLevels.createTitle")}
        isOpen={isModalOpen}
        closable={false}
        footer={null}
        primaryButtonText={translator("questionBank.modal.createButton")}
        cancelText={translator("questionBank.modal.cancelButton")}
        handleOnCancel={handleOnCancel}
        className="rs-org-modal rs-org-modal-md"
      >
        <DifficultyLevelModalBody
          formName={DIFFICULTY_LEVEL_FORM}
          isDeleteAction={false}
          form={form}
          handleOnSubmit={handleOnSubmit}
          initialValues={difficultyLevelnitialValue}
        />
      </NewCustomModal>
    </AntdFlex>
  );
};

export default DifficultyLevelComponenet;
