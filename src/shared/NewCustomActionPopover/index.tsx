import React from "react";

import { AntdList, AntdPopver } from "@/core/AntdWrappers";
import { MoreOutlined } from "@/core/AntdIconsWrappers";

import NewCustomModal from "@/shared/NewCustomModal";

import { INewCustomActionPopoverComponent, IAction } from "@/shared/NewCustomActionPopover/newCustomActionPopover";
import translator from "@/i18n/translator";
import { modalConfig } from "@/shared/NewCustomActionPopover/util";

import "./style.scss";
import CustomStepperModal from "../CustomStepperModal";

const NewCustomActionPopoverComponent: React.FC<INewCustomActionPopoverComponent> = ({
  formName,
  actionListArray,
  form,
  isOpen,
  togglePopoverOpen,
  isModalOpen,
  toggleModal,
  selectedAction = "",
  setSelectedAction,
  steps,
  width,
  children,
  className,
  handleOnEditSubmit,
  isCustomStepperModal,
  customStepperTitle,
  initialValues,
  isLoading = false,
  status,
  isDraftButton,
  confirmationTitle,
  confirmationMsg,
  uid,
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
    toggleModal();
    form.resetFields();
  };

  // Content of the popover i.e listing of actions
  const popoverContent = () => {
    return (
      <AntdList
        size="small"
        bordered={false}
        dataSource={actionListArray}
        renderItem={(item: IAction) => (
          <AntdList.Item
            onClick={() => handleOnActionClick(item)}
            className={`fs-3 fw-medium py-1 cursor-pointer text-danger`}
            style={{ color: `${item.key == "closeProgram" ? "text-danger" : ""}` }}
          >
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
        <MoreOutlined />
      </AntdPopver>
      {/* Added this conditional rendering in case of custom stepper modal form */}
      {isCustomStepperModal ? (
        <CustomStepperModal
          className="full-screen-modal"
          title={customStepperTitle}
          isOpen={isModalOpen}
          formName={formName}
          width={1000}
          closable={false}
          primaryButtonText={translator("settings.program.button.saveAndnext")} //settings.program.button.continue
          cancelText={translator("settings.program.button.cancel")}
          handleOnCancel={toggleModal}
          handleOnSubmit={handleOnEditSubmit}
          steps={steps}
          isDraftButton={isDraftButton}
          status={status}
          initialValues={initialValues}
          isLoading={isLoading}
          confirmationTitle={confirmationTitle}
          confirmationMsg={confirmationMsg}
          uid={uid}
        />
      ) : (
        isModalOpen && (
          <NewCustomModal
            form={form}
            formName={formName}
            title={translator(findActionFromActionList(selectedAction)?.modalTitle || "")}
            isOpen={isModalOpen}
            closable={false}
            footer={null}
            width={width}
            primaryButtonText={translator(modalConfig[selectedAction]?.primaryButtonText) || ""}
            isDanger={modalConfig[selectedAction]?.primaryButtonType === "danger" || false}
            cancelText={translator("modal.cancelButtonText")}
            handleOnCancel={handleOnCancel}
            className={className}
          >
            {children}
          </NewCustomModal>
        )
      )}
    </>
  );
};

export default NewCustomActionPopoverComponent;
