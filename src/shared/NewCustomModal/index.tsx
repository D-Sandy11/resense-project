/* eslint-disable @typescript-eslint/no-explicit-any */

import React from "react";
import { AntdButton, AntdFlex, AntdForm, AntdModal, Typography } from "@/core/AntdWrappers";

const { Title } = Typography;

interface CustomModalProps {
  form: any;
  formName: string;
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
  handleSecondaryButtonClick?: () => void;
  handleOnCancel: () => void;
  className?: string;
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
}) => {
  const [submittable, setSubmittable] = React.useState<boolean>(false);
  const values = AntdForm.useWatch([], form);

  React.useEffect(() => {
    form
      .validateFields({ validateOnly: true })
      .then(() => setSubmittable(true))
      .catch(() => setSubmittable(false));
  }, [form, values]);

  const handleOnSubmit = () => {
    form.submit();
  };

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
      footer={
        <AntdFlex justify="end" className="d-flex align-center gap-7 rs-action-footer px-2 py-1">
          <AntdFlex justify="end" className="modal-header-action-btn">
            <AntdButton
              form={formName}
              disabled={!submittable}
              onClick={handleOnSubmit}
              danger={isDanger}
              type="primary"
              htmlType="submit"
            >
              {primaryButtonText}
            </AntdButton>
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

export default NewCustomModal;
