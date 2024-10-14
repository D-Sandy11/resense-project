/* eslint-disable @typescript-eslint/no-explicit-any */

import React from "react";
import { AntdButton, AntdFlex, AntdForm, AntdModal, Typography } from "@/core/AntdWrappers";

const { Title } = Typography;

interface CustomModalProps {
  form: any;
  formName: string;
  title: string;
  isOpen?: boolean;
  children: React.ReactNode;
  footer?: React.ReactNode;
  width?: string | number;
  closable?: boolean;
  primaryButtonText?: string;
  isDanger?: boolean;
  secondaryButtonText?: string;
  cancelText?: string;
  handleSecondaryButtonClick?: () => void;
  handleOnCancel: () => void;
  className?: string;
  centered?: boolean;
}

const NewCustomModal: React.FC<CustomModalProps> = ({
  form,
  formName,
  title,
  isOpen,
  width,
  closable = false,
  children,
  primaryButtonText,
  isDanger,
  cancelText = "Cancel",
  handleOnCancel,
  className,
  centered,
}) => {
  const [submittable, setSubmittable] = React.useState<boolean>(false);
  const values = AntdForm.useWatch([], form);

  React.useEffect(() => {
    form
      .validateFields({ validateOnly: true })
      .then((values) => {
        console.log("right right ", values);
        setSubmittable(true);
      })
      .catch((values) => {
        console.log("wrong wrong", values);
        setSubmittable(false);
      });
  }, [form, values]);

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
            <AntdButton
              form={formName}
              disabled={!submittable}
              onClick={form.submit}
              danger={isDanger}
              type="primary"
              style={{ backgroundColor: !submittable ? "#a7bfed" : undefined, color: "white" }}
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
    </AntdModal>
  );
};

export default NewCustomModal;
