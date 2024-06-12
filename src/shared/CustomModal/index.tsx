import React from "react";
import { Modal } from "antd";
import { AntdButton, AntdFlex, Typography } from "@/core/AntdWrappers";
const { Title } = Typography;

interface CustomModalProps {
  title: string;
  isOpen: boolean;
  children: React.ReactNode;
  footer?: React.ReactNode;
  width?: string | number;
  closable?: boolean;
  primaryButtonText?: string;
  isDanger?: boolean;
  secondaryButtonText?: string;
  cancelText?: string;
  handlePrimaryButtonClick: () => void;
  handleSecondaryButtonClick?: () => void;
  handleOnCancel: () => void;
  isPrimaryButtonDisabled?: boolean;
  className?: string;
}

const CustomModal: React.FC<CustomModalProps> = ({
  title,
  isOpen,
  footer,
  width,
  closable = false,
  children,
  primaryButtonText,
  isDanger,
  cancelText = "Cancel",
  handlePrimaryButtonClick,
  handleOnCancel,
  isPrimaryButtonDisabled,
  className,
}) => {
  return (
    <Modal
      title={
        <AntdFlex justify="space-between" align="center">
          <Title level={5} className="fw-bold">
            {title}
          </Title>
          <AntdFlex justify="end" className="modal-header-action-btn">
            <AntdButton
              disabled={isPrimaryButtonDisabled}
              danger={isDanger}
              type="primary"
              htmlType="submit"
              onClick={handlePrimaryButtonClick}
            >
              {primaryButtonText}
            </AntdButton>
            <AntdButton onClick={handleOnCancel}>{cancelText}</AntdButton>
          </AntdFlex>
        </AntdFlex>
      }
      open={isOpen}
      footer={footer}
      width={width}
      closable={closable}
      className={className}
    >
      {children}
    </Modal>
  );
};

export default CustomModal;
