import React from "react";

import { AntdButton, AntdFlex, AntdTypography } from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";
import { difficultyLevelColumns, difficultyLevelnitialValue } from "../../utils";
import { IDifficultyLevelComponenet } from "../../QuestionBank";
import translator from "@/i18n/translator";
import NewCustomModal from "@/shared/NewCustomModal";
import { DIFFICULTY_LEVEL_FORM } from "../../constant";
import DifficultyLevelModalBody from "./DifficultyLevelModalBody";

const { Text } = AntdTypography;

const DifficultyLevelComponenet: React.FC<IDifficultyLevelComponenet> = ({
  dataSource,
  isModalOpen,
  toggleModalOpen,
  handleOnCancel,
  isLoading,
  handleOnSubmit,
  form,
}) => {
  return (
    <AntdFlex vertical gap="middle" className="flex-1 ovf-y p-1">
      <AntdFlex justify="space-between" align="center">
        <Text className="fs-5 fw-bold">{translator("questionBank.difficultyLevels.title")}</Text>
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
