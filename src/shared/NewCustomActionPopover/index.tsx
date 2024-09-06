import React from "react";

import { AntdList, AntdPopver } from "@/core/AntdWrappers";
import { MoreOutlined } from "@/core/AntdIconsWrappers";

import NewCustomModal from "@/shared/NewCustomModal";

import { INewCustomActionPopoverComponent, IAction } from "@/shared/NewCustomActionPopover/newCustomActionPopover";
import translator from "@/i18n/translator";
import { modalConfig } from "@/shared/NewCustomActionPopover/util";

import "./style.scss";
// import { resetState } from "@/features/Academics/EvaluationTools/Tools/slice";
// import { useAppDispatch } from "@/redux/reduxHooks";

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
  width,
  children,
  className,
  // onCancel,
}) => {
  //Find item from action list
  const findActionFromActionList = (item: string) => actionListArray.find((action: IAction) => action.key === item);
  // const dispatch = useAppDispatch();
  //Handle on action list item
  const handleOnActionClick = (item: IAction) => {
    setSelectedAction(findActionFromActionList(item.key)?.key || "");
    togglePopoverOpen();
    toggleModal();
  };

  // Handle on cancel of modal
  const handleOnCancel = () => {
    toggleModal();
    // if (onCancel) onCancel();
    // dispatch(resetState());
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
        <MoreOutlined />
      </AntdPopver>
      {isModalOpen && (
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
          centered={true}
        >
          {children}
        </NewCustomModal>
      )}
    </>
  );
};

export default NewCustomActionPopoverComponent;
