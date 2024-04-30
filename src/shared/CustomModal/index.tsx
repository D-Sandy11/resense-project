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
  secondaryButtonText?: string;
  cancelText?: string;
  handlePrimaryButtonClick: () => void;
  handleSecondaryButtonClick?: () => void;
  setIsModalVisible: React.Dispatch<React.SetStateAction<boolean>>;
}

const CustomModal: React.FC<CustomModalProps> = ({
  title,
  isOpen,
  footer,
  width,
  closable = false,
  children,
  primaryButtonText,
  cancelText = "Cancel",
  handlePrimaryButtonClick,
  setIsModalVisible,
}) => {
  const value = "horizontal";
  return (
    <Modal
      title={
        <AntdFlex justify="space-between">
          <AntdFlex vertical={value === "horizontal"} align="left">
            <Title level={4} style={{ margin: 0 }}>
              {title}
            </Title>
          </AntdFlex>
          <AntdFlex justify="end" gap="large">
            <AntdButton key="submit" type="primary" onClick={handlePrimaryButtonClick}>
              {primaryButtonText}
            </AntdButton>
            <AntdButton onClick={() => setIsModalVisible(false)}>{cancelText}</AntdButton>
          </AntdFlex>
        </AntdFlex>
      }
      open={isOpen}
      footer={footer}
      width={width}
      closable={closable}
    >
      {children}
    </Modal>
  );
};

export default CustomModal;
