import { FormikProps } from "formik";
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

type ICommonFormType = IFormValues;

export interface ICustomActionPopoverComponent {
  actionListArray: IAction[];
  formik?: FormikProps<ICommonFormType>;
  useFormik?: boolean;
  isOpen: boolean;
  togglePopoverOpen: () => void;
  isModalOpen: boolean;
  toggleModal: () => void;
  selectedAction: string | undefined;
  setSelectedAction: (action: string) => void;
  width?: number;
  isPrimaryButtonDisabled: boolean;
  children: React.ReactNode;
  className?: string;
  handleOnModalCancelClick?: () => void;
  handlePrimaryButtonClick?: () => void;
}
