/* eslint-disable @typescript-eslint/no-explicit-any */

import React from "react";

export interface IAction {
  key: string;
  value: string;
  modalTitle: string;
}

export interface IModalConfig {
  [key: string]: {
    primaryButtonText: string;
    primaryButtonType: "Primary" | "danger";
  };
}

// TODO: Will need this once we found the type for antd's useForm
// type ICommonFormType = IFormValues;

export interface INewCustomActionPopoverComponent {
  formName: string;
  actionListArray: IAction[];
  form: any;
  isOpen: boolean;
  togglePopoverOpen: () => void;
  isModalOpen: boolean;
  toggleModal: () => void;
  selectedAction: string | undefined;
  setSelectedAction: (action: string) => void;
  width?: number;
  children: React.ReactNode;
  className?: string;
  steps?: any;
  isCustomStepperModal?: boolean;
  customStepperTitle?: string;
  handleOnEditSubmit?: any;
  initialValues?: any;
  status?: string;
  isDraftButton?: boolean;
  isLoading?: boolean;
  confirmationTitle?: string;
  confirmationMsg?: string;
  uid?: string | undefined;
}
