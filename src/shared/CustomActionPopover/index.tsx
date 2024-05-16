import React, { useState } from "react";
import { FormikProps, FormikValues } from "formik";

import { AntdList, AntdPopver } from "@/core/AntdWrappers";
import { MoreOutlined } from "@/core/AntdIconsWrappers";
import CustomModal from "@/shared/CustomModal";

import translator from "@/i18n/translator";

export interface IAction {
  key: string;
  value: string;
  modalTitle: string;
}

interface IModalConfig {
  [key: string]: {
    primaryButtonText: string;
    primaryButtonType: "Primary" | "danger";
  };
}

interface ICustomActionPopoverComponent {
  actionListArray: IAction[];
  ModalComponent: React.FC<{ formik: FormikProps<FormikValues>; selectedAction: string }>;
  selectedAction: string;
  setSelectedAction: (selectedAction: string) => void;
  formik: FormikProps<FormikValues>;
  isPrimaryButtonDisabled: boolean;
  handleOnModalCancelClick: () => void;
}

const CustomActionPopoverComponent: React.FC<ICustomActionPopoverComponent> = ({
  actionListArray,
  ModalComponent,
  formik,
  selectedAction,
  setSelectedAction,
  isPrimaryButtonDisabled,
  handleOnModalCancelClick,
}) => {
  const modalConfig: IModalConfig = {
    edit: {
      primaryButtonText: "modal.edit",
      primaryButtonType: "Primary",
    },
    delete: {
      primaryButtonText: "modal.delete",
      primaryButtonType: "danger",
    },
    activeUser: {
      primaryButtonText: "modal.activate",
      primaryButtonType: "Primary",
    },
    deactivateUser: {
      primaryButtonText: "modal.deactivate",
      primaryButtonType: "danger",
    },
    resendInvitation: {
      primaryButtonText: "modal.resendInvitation",
      primaryButtonType: "danger",
    },
    cancelInvitation: {
      primaryButtonText: "modal.cancelInvitation",
      primaryButtonType: "danger",
    },
  };

  //Action Popover state and toggler function
  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => {
    setIsOpen(!isOpen);
  };

  //Edit Modal state and toggler function
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const handleOnCancel = () => {
    toggleModal();
    handleOnModalCancelClick();
  };

  // Content of the popver i.e listing of actions
  const popoverContent = () => {
    return (
      <AntdList
        size="small"
        bordered={false}
        dataSource={actionListArray.map((action) => action.value)}
        renderItem={(item) => (
          <AntdList.Item
            onClick={() => {
              setSelectedAction(actionListArray.find((action) => action.value === item)?.key || "");
              togglePopoverOpen();
              toggleModal();
            }}
          >
            {item}
          </AntdList.Item>
        )}
      />
    );
  };

  return (
    <>
      <AntdPopver
        trigger="click"
        content={popoverContent}
        placement="bottomRight"
        open={isOpen}
        onOpenChange={togglePopoverOpen}
      >
        <MoreOutlined />
      </AntdPopver>
      <CustomModal
        title={translator(actionListArray.find((action) => action.key === selectedAction)?.modalTitle || "")}
        isOpen={isModalOpen}
        closable={false}
        footer={null}
        width={selectedAction === "cancelInvitation" ? 700 : 500}
        primaryButtonText={translator(modalConfig[selectedAction]?.primaryButtonText) || ""}
        isDanger={modalConfig[selectedAction]?.primaryButtonType === "danger" || false}
        cancelText={translator("modal.cancelButtonText")}
        handlePrimaryButtonClick={formik.handleSubmit}
        isPrimaryButtonDisabled={isPrimaryButtonDisabled}
        handleOnCancel={handleOnCancel}
      >
        <ModalComponent formik={formik} selectedAction={selectedAction} />
      </CustomModal>
    </>
  );
};

export default CustomActionPopoverComponent;
