/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { useState } from "react";
import { AntdButton, AntdFlex, AntdForm, AntdModal, Typography } from "@/core/AntdWrappers";
import CustomStepper, { IStepItem } from "../CustomStepper";
import CustomSpinner from "../CustomSpinner";
import { PROGRAM_STATUS } from "@/features/Settings/Programs/constants";
import ConfirmationModal from "../ConfirmationModal";
import isEqual from "lodash/isEqual";
import pick from "lodash/pick";
import { FormInstance } from "antd";

const { Title } = Typography;

interface ICustomStepperModal {
  title: string | undefined;
  isOpen: boolean;
  width?: number;
  formName: string;
  closable?: boolean;
  steps: (
    form: any,
    currentStep: number,
    isDraft?: boolean,
    status?: string,
    isViewMode?: boolean,
    uid?: string,
  ) => IStepItem[];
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
    handleCancel: () => void,
    form: FormInstance,
  ) => void;
  isDraftButton?: boolean;
  initialValues?: any;
  className?: string;
  status?: string;
  isLoading?: boolean;
  isViewMode?: boolean;
  confirmationTitle?: any;
  confirmationMsg?: any;
  confirmationPrimaryText?: any;
  confirmationCancelText?: any;
  uid?: string;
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
  confirmationTitle = "Confirm Cancellation",
  confirmationMsg = "Are you sure you want to cancel? All unsaved changes will be lost.",
  confirmationPrimaryText = "Save as Draft",
  confirmationCancelText = "Yes - Cancel",
  uid = "",
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isDraft, setIsDraft] = useState(false);
  const [savedStepValues, setSavedStepValues] = useState<{ [key: number]: any }>({});

  //const [isDirty, setIsDirty] = useState(false); // Track if the form is dirty
  const [isConfirmationModalVisible, setIsConfirmationModalVisible] = useState(false);
  const toggleConfirmationModal = () => setIsConfirmationModalVisible(!isConfirmationModalVisible);

  const [form] = AntdForm.useForm();

  const isLastStep = currentStep !== steps(form, currentStep).length - 1;

  //This is to check is we are on last step and view mode is not,wheather to show button or not
  const isOnLastStep = currentStep === steps(form, currentStep).length - 1;
  const shouldShowSubmitButton = !(isViewMode && isOnLastStep);

  //const nextStep = () => setCurrentStep((prev) => prev + 1);

  const nextStep = () => {
    const currentValues = form.getFieldsValue();
    setSavedStepValues((prev) => ({
      ...prev,
      [currentStep]: currentValues,
    }));
    setCurrentStep((prev) => prev + 1);
  };

  const prevStep = () => {
    setCurrentStep((prev) => prev - 1);
    //setIsDirty(false);
  };

  // Handle on Finish
  const handleFinish = () => {
    const currentValues = form.getFieldsValue();
    const isDirtyNew = checkIfDirty(currentValues);

    if (!isDirtyNew && !isDraft) {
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
          handleOnSubmit(filteredValues, currentStep, isLastStep, nextStep, isDraft, handleCancel, form);
        })
        .catch((errorInfo) => {
          console.log("Validation Failed:", errorInfo);
        });
    } else {
      // Full validation for submission
      form
        .validateFields()
        .then((values) => {
          handleOnSubmit(values, currentStep, isLastStep, nextStep, isDraft, handleCancel, form);
        })
        .catch((errorInfo) => {
          console.log("Validation Failed:", errorInfo);
        });
    }
  };

  // Handle on cancel click
  const handleCancel = () => {
    handleOnCancel();
    setCurrentStep(0);
    form.resetFields();
  };

  //Added confirmation modal in case of program creation or draft
  const handleOnConfirmationCancel = () => {
    if (status !== PROGRAM_STATUS.ACTIVE && status !== PROGRAM_STATUS.CLOSED && !isViewMode) {
      toggleConfirmationModal();
    } else {
      handleCancel();
    }
  };

  // const checkIfDirty = (currentValues: any) => {
  //   const relevantInitialValues = pick(initialValues, Object.keys(currentValues));
  //   return !isEqual(currentValues, relevantInitialValues);
  // };

  const checkIfDirty = (currentValues: any) => {
    const savedValues = savedStepValues[currentStep];
    if (savedValues) {
      const relevantSavedValues = pick(savedValues, Object.keys(currentValues));
      return !isEqual(currentValues, relevantSavedValues);
    } else {
      const relevantInitialValues = pick(initialValues, Object.keys(currentValues));
      return !isEqual(currentValues, relevantInitialValues);
    }
  };

  const handleDraftClick = () => {
    setIsDraft(true);
    form.submit();
  };

  const handleSubmitClick = () => {
    setIsDraft(false);
    form.submit();
  };

  React.useEffect(() => {
    form.setFieldsValue(initialValues);
  }, [initialValues, form]);

  return (
    <>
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
              {isDraftButton && status !== PROGRAM_STATUS.ACTIVE && (
                <AntdButton form="wizardForm" danger={isDanger} type="default" onClick={handleDraftClick}>
                  {"Save as Draft"}
                </AntdButton>
              )}

              {shouldShowSubmitButton && (
                <AntdButton form="wizardForm" danger={isDanger} type="primary" onClick={handleSubmitClick}>
                  {currentStep === steps(form, currentStep).length - 1
                    ? formName == "editProgram"
                      ? "Update"
                      : "Create"
                    : primaryButtonText}
                </AntdButton>
              )}

              <AntdButton onClick={handleOnConfirmationCancel}>{isViewMode ? "Close" : cancelText}</AntdButton>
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
            className="d-flex flex-column flex-1 ovf-y"
            //onValuesChange={() => setIsDirty(true)}
          >
            <CustomStepper
              steps={steps(form, currentStep, isDraft, status, isViewMode, uid)}
              current={currentStep}
              className="no-divider"
              onStepChange={(step) => setCurrentStep(step)}
            />
          </AntdForm>
        )}
      </AntdModal>
      <ConfirmationModal
        isModalOpen={isConfirmationModalVisible}
        confirmationTitle={confirmationTitle}
        confirmationMsg={confirmationMsg}
        onConfirmOk={() => {
          handleDraftClick();
          toggleConfirmationModal();
        }}
        confirmationPrimaryText={confirmationPrimaryText}
        onConfirmCancel={() => {
          toggleConfirmationModal();
          handleCancel();
        }}
        confirmationCancelText={confirmationCancelText}
        isDanger={false}
        className="rs-org-modal rs-org-modal-sm"
        isDraftButton={isDraftButton}
      />
    </>
  );
};

export default CustomStepperModal;
