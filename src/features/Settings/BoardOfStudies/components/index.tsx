import { AntdButton, AntdFlex, Typography } from "@/core/AntdWrappers";
import { CustomTable } from "@/shared/CustomTable";
import translator from "@/i18n/translator";

import { boardOfStudiesColumns } from "../utils";
import React from "react";
import { IBoardOfStudiesComponentProps } from "../BoardOfStudies";
import NewCustomModal from "@/shared/NewCustomModal";
import { CREATE_FORM } from "../constant";
import BoardOfStudiesModalBody from "./BoardOfStudiesModalBody";

const { Title } = Typography;
const formName = CREATE_FORM;

const BoardOfStudiesComponent: React.FC<IBoardOfStudiesComponentProps> = ({
  form,
  isModalOpen,
  dataSource,
  toggleModalOpen,
  handleOnCancel,
}) => {
  return (
    <AntdFlex vertical gap={16} className="flex-1 ovf-y">
      <AntdFlex justify="space-between" className="rs-sub-page-head">
        <Title level={5} className="fw-bold">
          {translator("settings.boardOfStudies.title")}
        </Title>
        <AntdFlex>
          <AntdButton type="primary" onClick={toggleModalOpen}>
            {translator("settings.boardOfStudies.modalTitle.create")}
          </AntdButton>
        </AntdFlex>
      </AntdFlex>
      <AntdFlex justify="space-between">
        <CustomTable className="wp100" isPagination={false} dataSource={dataSource} columns={boardOfStudiesColumns()} />
      </AntdFlex>

      <NewCustomModal
        form={form}
        formName={formName}
        title={translator("courseMaster.category.createTitle")}
        isOpen={isModalOpen}
        closable={false}
        footer={null}
        primaryButtonText={translator("courseMaster.createButton")}
        cancelText={translator("courseMaster.cancelButton")}
        handleOnCancel={handleOnCancel}
        className="rs-org-modal rs-org-modal-md"
      >
        <BoardOfStudiesModalBody formName={formName} form={form} isDeleteAction={false} />
      </NewCustomModal>
    </AntdFlex>
  );
};

export default BoardOfStudiesComponent;
