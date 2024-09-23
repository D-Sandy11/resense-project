import React from "react";

import { AntdButton, AntdFlex, AntdModal, Typography } from "@/core/AntdWrappers";

const { Title } = Typography;
interface CustomBaseModalProps {
  title: string;
  isOpen?: boolean;
  children: React.ReactNode;
  width?: string | number;
  closable?: boolean;
  secondaryButtonText?: string;
  cancelText?: string;
  handleOnCancel: () => void;
  className?: string;
  centered?: boolean;
}

const CustomBaseModal: React.FC<CustomBaseModalProps> = ({
  title,
  isOpen,
  width,
  closable = false,
  children,
  cancelText = "Cancel",
  handleOnCancel,
  className,
  centered,
}) => {
  return (
    <AntdModal
      title={
        <AntdFlex justify="space-between" align="center">
          <Title level={5} className="fw-bold">
            {title}
          </Title>
        </AntdFlex>
      }
      open={isOpen}
      centered={centered}
      footer={
        <AntdFlex justify="end" className="d-flex align-center rs-action-footer">
          <AntdFlex justify="end" className="modal-header-action-btn">
            <AntdButton onClick={handleOnCancel}>{cancelText}</AntdButton>
          </AntdFlex>
        </AntdFlex>
      }
      width={width}
      closable={closable}
      className={className}
    >
      {children}
    </AntdModal>
  );
};

export default CustomBaseModal;
