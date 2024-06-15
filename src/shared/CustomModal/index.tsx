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
  isSecondaryButtonDisabled?: boolean;
}

const CustomModal: React.FC<CustomModalProps> = ({
  title,
  isOpen,
  width,
  closable = false,
  children,
  primaryButtonText,
  secondaryButtonText,
  isDanger,
  cancelText = "Cancel",
  handlePrimaryButtonClick,
  handleOnCancel,
  isPrimaryButtonDisabled,
  className,
  handleSecondaryButtonClick,
  isSecondaryButtonDisabled,
}) => {
  return (
    <Modal
      title={
        <AntdFlex justify="space-between" align="center">
          <Title level={5} className="fw-bold">
            {title}
          </Title>
        </AntdFlex>
      }
      open={isOpen}
      footer={
        <AntdFlex justify="end" className="d-flex align-center rs-action-footer">
          <AntdFlex justify="end" className="modal-header-action-btn">
            <AntdButton onClick={handleOnCancel}>{cancelText}</AntdButton>
            <AntdButton
              disabled={isPrimaryButtonDisabled}
              danger={isDanger}
              type="primary"
              htmlType="submit"
              onClick={handlePrimaryButtonClick}
            >
              {primaryButtonText}
            </AntdButton>
          </AntdFlex>
        </AntdFlex>
      }
      width={width}
      closable={closable}
      className={className}
    >
      {children}
    </Modal>
  );
};

export default CustomModal;
