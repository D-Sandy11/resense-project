/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { FormikProps } from "formik";

import CustomModal from "@/shared/CustomModal";
import AdminModalBody from "@/features/Settings/Admins/components/AdminModalBody";
import { AntdPopver } from "@/core/AntdWrappers";
import { MoreOutlined } from "@/core/AntdIconsWrappers";

import { IModalConfig } from "@/features/Settings/Admins/admins";
import translator from "@/i18n/translator";

import { CANCEL_INVITATION } from "@/features/Settings/constants";

interface IActionPopoverComponent {
  popoverContent: () => JSX.Element;
  isOpen: boolean;
  togglePopoverOpen: () => void;
  modalConfig: IModalConfig;
  selectedAction: string;
  isModalOpen: boolean;
  handleFormSubmit: () => void;
  toggleAddAdmin: () => void;
  formik: FormikProps<any>;
}

const ActionPopoverComponent: React.FC<IActionPopoverComponent> = ({
  popoverContent,
  isOpen,
  togglePopoverOpen,
  modalConfig,
  selectedAction,
  isModalOpen,
  handleFormSubmit,
  toggleAddAdmin,
  formik,
}) => {
  return (
    <>
      <AntdPopver content={popoverContent} placement="bottomRight" open={isOpen} onOpenChange={togglePopoverOpen}>
        <MoreOutlined />
      </AntdPopver>

      <CustomModal
        title={modalConfig[selectedAction]?.title || ""}
        isOpen={isModalOpen}
        closable={false}
        footer={null}
        width={selectedAction === CANCEL_INVITATION ? 700 : 500}
        primaryButtonText={modalConfig[selectedAction]?.primaryButtonText || ""}
        isDanger={modalConfig[selectedAction]?.primaryButtonType === "danger" || false}
        cancelText={translator("settings.admins.cancelButtonText")}
        handlePrimaryButtonClick={handleFormSubmit}
        handleOnCancel={toggleAddAdmin}
      >
        <AdminModalBody
          handleChange={formik.handleChange}
          values={formik.values}
          errors={formik.errors}
          touched={formik.touched}
          selectedAction={selectedAction}
        />
      </CustomModal>
    </>
  );
};

export default ActionPopoverComponent;
