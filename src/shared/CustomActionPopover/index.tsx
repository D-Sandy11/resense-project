import React from "react";

import { AntdList, AntdPopver } from "@/core/AntdWrappers";
import { MoreOutlined } from "@/core/AntdIconsWrappers";

import CustomModal from "@/shared/CustomModal";

import translator from "@/i18n/translator";

import { ICustomActionPopoverComponent, IAction } from "./customActionPopover";
import { modalConfig } from "./util";

import "./style.scss";

const CustomActionPopoverComponent: React.FC<ICustomActionPopoverComponent> = ({
  actionListArray,
  formik,
  useFormik = true,
  isOpen,
  togglePopoverOpen,
  isModalOpen,
  toggleModal,
  selectedAction = "",
  setSelectedAction,
  width,
  isPrimaryButtonDisabled,
  children,
  className,
  handleOnModalCancelClick,
  handlePrimaryButtonClick,
}) => {
  //Find item from action list
  const findActionFromActionList = (item: string) => actionListArray.find((action: IAction) => action.key === item);

  //Handle on action list item
  const handleOnActionClick = (item: IAction) => {
    setSelectedAction(findActionFromActionList(item.key)?.key || "");
    togglePopoverOpen();
    toggleModal();
  };

  // Handle on cancel of modal
  const handleOnCancel = () => {
    handleOnModalCancelClick && handleOnModalCancelClick();
    toggleModal();
    if (useFormik && formik) {
      formik.resetForm();
    }
  };

  // Content of the popover i.e listing of actions
  const popoverContent = () => {
    return (
      <AntdList
        size="small"
        bordered={false}
        dataSource={actionListArray}
        renderItem={(item: IAction) => (
          <AntdList.Item onClick={() => handleOnActionClick(item)} className="fs-3 fw-medium py-1 cursor-pointer">
            {translator(item.value)}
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
        overlayClassName="rs-popover"
      >
        <MoreOutlined className="fs-6" />
      </AntdPopver>
      {isModalOpen && (
        <CustomModal
          title={translator(findActionFromActionList(selectedAction)?.modalTitle || "")}
          isOpen={isModalOpen}
          closable={false}
          footer={null}
          width={width}
          primaryButtonText={translator(modalConfig[selectedAction]?.primaryButtonText) || ""}
          isDanger={modalConfig[selectedAction]?.primaryButtonType === "danger" || false}
          cancelText={translator("modal.cancelButtonText")}
          handlePrimaryButtonClick={
            useFormik && formik ? () => formik.handleSubmit() : handlePrimaryButtonClick || (() => {})
          }
          isPrimaryButtonDisabled={isPrimaryButtonDisabled}
          handleOnCancel={handleOnCancel}
          className={className}
        >
          {children}
        </CustomModal>
      )}
    </>
  );
};

export default CustomActionPopoverComponent;
