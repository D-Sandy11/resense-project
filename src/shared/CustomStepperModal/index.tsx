/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { useState } from "react";
import { AntdButton, AntdFlex, AntdForm, AntdModal, Typography } from "@/core/AntdWrappers";
import CustomStepper from "../CustomStepper";

const { Title } = Typography;

const CustomStepperModal: React.FC<any> = ({
  title,
  isOpen,
  width,
  closable = false,
  steps,
  primaryButtonText,
  isDanger,
  cancelText = "Cancel",
  handleOnCancel,
  handleOnSubmit,
  initialValues,
  className,
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [form] = AntdForm.useForm();

  const nextStep = () => setCurrentStep((prev) => prev + 1);
  const prevStep = () => setCurrentStep((prev) => prev - 1);

  const handleFinish = (values: any) => {
    console.log("here", values);
    handleOnSubmit(values, currentStep);

    if (currentStep !== steps(form, currentStep).length - 1) {
      nextStep();
    }
  };

  const handleCancel = () => {
    handleOnCancel();
    form.resetFields();
    setCurrentStep(0);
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
            {currentStep > 0 && (
              <AntdButton onClick={prevStep} type="primary">
                Back
              </AntdButton>
            )}
            <AntdButton form="wizardForm" danger={isDanger} type="primary" htmlType="submit">
              {currentStep === steps(form, currentStep).length - 1 ? "Done" : primaryButtonText}
            </AntdButton>
            <AntdButton onClick={handleCancel}>{cancelText}</AntdButton>
          </AntdFlex>
        </AntdFlex>
      }
      width={width}
      closable={closable}
      className={className}
    >
      <AntdForm form={form} onFinish={handleFinish} layout="vertical" initialValues={initialValues} id="wizardForm">
        <CustomStepper steps={steps(form, currentStep)} current={currentStep} />
      </AntdForm>
    </AntdModal>
  );
};

export default CustomStepperModal;
