/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { useState } from "react";
import { AntdButton, AntdFlex, AntdForm, AntdModal, Typography } from "@/core/AntdWrappers";
import CustomStepper, { IStepItem } from "../CustomStepper";
import CustomSpinner from "../CustomSpinner";

const { Title } = Typography;

interface ICustomStepperModal {
  title: string | undefined;
  isOpen: boolean;
  width?: number;
  formName: string;
  closable?: boolean;
  steps: (form: any, currentStep: number, isDraft?: boolean, status?: string, isViewMode?: boolean) => IStepItem[];
  primaryButtonText: string;
  isDanger?: boolean;
  cancelText?: string;
  handleOnCancel: () => void;
  handleOnSubmit: (
    values: any,
    currentStep: number,
    isLastStep: boolean,
    nextStep: () => void,
    isDraft: boolean,
    resetFormFields: () => void,
  ) => void;
  isDraftButton?: boolean;
  initialValues?: any;
  className?: string;
  status?: string;
  isLoading?: boolean;
  isViewMode?: boolean;
}

const CustomStepperModal: React.FC<ICustomStepperModal> = ({
  title,
  isOpen,
  width,
  formName,
  closable = false,
  steps,
  primaryButtonText,
  isDanger,
  cancelText = "Cancel",
  handleOnCancel,
  handleOnSubmit,
  isDraftButton = true,
  initialValues,
  className,
  status,
  isLoading = false,
  isViewMode = false,
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isDraft, setIsDraft] = useState(false);
  const [isDirty, setIsDirty] = useState(false); // Track if the form is dirty

  const [form] = AntdForm.useForm();

  const nextStep = () => setCurrentStep((prev) => prev + 1);
  const prevStep = () => {
    setCurrentStep((prev) => prev - 1);
    setIsDirty(false);
  };

  const handleFinish = () => {
    const isLastStep = currentStep !== steps(form, currentStep).length - 1;

    if (!isDirty && !isDraft) {
      // If no changes were made, skip the API call and go to the next step
      if (isLastStep) {
        nextStep();
        return;
      } else {
        handleCancel();
      }
    }

    if (isDraft) {
      // Get the form values as an array of key-value pairs
      const fieldsToValidate = Object.entries(form.getFieldsValue())
        .filter(([, value]) => {
          // Apply your filtering logic here based on key or value
          return value !== undefined && value !== null && value !== "";
        })
        .map(([key]) => key); // Extract the keys of the fields that need to be validated

      form
        .validateFields(fieldsToValidate)
        .then((filteredValues) => {
          handleOnSubmit(filteredValues, currentStep, isLastStep, nextStep, isDraft, resetFormFields);
        })
        .catch((errorInfo) => {
          console.log("Validation Failed:", errorInfo);
        });
    } else {
      // Full validation for submission

      form
        .validateFields()
        .then((values) => {
          handleOnSubmit(values, currentStep, isLastStep, nextStep, isDraft, resetFormFields);
        })
        .catch((errorInfo) => {
          console.log("Validation Failed:", errorInfo);
        });
    }
  };

  const resetFormFields = () => {
    form.resetFields();
  };

  const handleCancel = () => {
    handleOnCancel();
    setCurrentStep(0);
    resetFormFields();
    setIsDirty(false); // Reset dirty state
  };

  React.useEffect(() => {
    form.setFieldsValue(initialValues);
  }, [initialValues, form]);

  const handleDraftClick = () => {
    setIsDraft(true);
    form.submit();
  };

  const handleSubmitClick = () => {
    setIsDraft(false);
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
        <AntdFlex justify="end" className="d-flex align-center rs-action-footer ">
          <AntdFlex justify="end" className="modal-header-action-btn">
            {currentStep > 0 && (
              <AntdButton onClick={prevStep} type="primary">
                Back
              </AntdButton>
            )}
            {isDraftButton && (
              <AntdButton form="wizardForm" danger={isDanger} type="default" onClick={handleDraftClick}>
                {"Save as Draft"}
              </AntdButton>
            )}
            <AntdButton form="wizardForm" danger={isDanger} type="primary" onClick={handleSubmitClick}>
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
      {isLoading ? (
        <CustomSpinner />
      ) : (
        <AntdForm
          form={form}
          name={formName}
          onFinish={handleFinish}
          layout="vertical"
          initialValues={initialValues}
          id="wizardForm"
          onValuesChange={() => setIsDirty(true)} // Set dirty state on value change
        >
          <CustomStepper steps={steps(form, currentStep, isDraft, status, isViewMode)} current={currentStep} />
        </AntdForm>
      )}
    </AntdModal>
  );
};

export default CustomStepperModal;
