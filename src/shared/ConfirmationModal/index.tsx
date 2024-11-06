import React from "react";
import { AntdButton, AntdFlex, AntdModal, Typography } from "@/core/AntdWrappers";

const { Title, Text } = Typography;

interface IConfirmationModalProps {
  isModalOpen: boolean;
  confirmationTitle: string;
  confirmationMsg: string;
  onConfirmOk?: () => void;
  confirmationPrimaryText: string;
  onConfirmCancel?: () => void;
  confirmationCancelText: string;
  isDanger: boolean;
  className: string;
  isDraftButton?: boolean;
}

const ConfirmationModal: React.FC<IConfirmationModalProps> = ({
  isModalOpen,
  confirmationTitle,
  confirmationMsg,
  onConfirmOk,
  confirmationPrimaryText,
  onConfirmCancel,
  confirmationCancelText,
  isDanger,
  className,
  isDraftButton,
}) => {
  return (
    <AntdModal
      title={
        <AntdFlex justify="space-between" align="center">
          <Title level={5} className="fw-bold">
            {confirmationTitle}
          </Title>
        </AntdFlex>
      }
      open={isModalOpen}
      footer={
        <AntdFlex justify="end" className="d-flex align-center rs-action-footer">
          <AntdFlex justify="end" className="modal-header-action-btn">
            <AntdButton onClick={onConfirmCancel} danger={isDanger}>
              {confirmationCancelText}
            </AntdButton>
            {isDraftButton && (
              <AntdButton onClick={onConfirmOk} type="primary">
                {confirmationPrimaryText}
              </AntdButton>
            )}
          </AntdFlex>
        </AntdFlex>
      }
      closable={false}
      className={className}
    >
      <Text className="fs-3">{confirmationMsg}</Text>
    </AntdModal>
  );
};

export default ConfirmationModal;
