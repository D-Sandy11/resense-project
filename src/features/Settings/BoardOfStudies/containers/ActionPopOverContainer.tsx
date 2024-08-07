import React, { useState } from "react";
import { IBoardOfStudies } from "../BoardOfStudies";
import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";
import { AntdForm } from "@/core/AntdWrappers";
import { DELETE_FORM, UPDATE_FORM } from "../constant";
import { boardOfStudiesActionList } from "../utils";
import BoardOfStudiesModalBody from "../components/BoardOfStudiesModalBody";
import { DELETE } from "../../constants";

interface IActionPopoverContainer {
  item: IBoardOfStudies;
}

const ActionPopover: React.FC<IActionPopoverContainer> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState("");

  const isDeleteAction = selectedAction === DELETE;
  const formName = isDeleteAction ? DELETE_FORM : UPDATE_FORM;

  const [form] = AntdForm.useForm();

  const togglePopoverOpen = () => setIsOpen(!isOpen);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  return (
    <NewCustomActionPopoverComponent
      formName={formName}
      form={form}
      actionListArray={boardOfStudiesActionList(item.attributes.is_editable, item.attributes.is_deletable)}
      isOpen={isOpen}
      selectedAction={selectedAction}
      togglePopoverOpen={togglePopoverOpen}
      setSelectedAction={setSelectedAction}
      width={700}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      className={!isDeleteAction ? "rs-org-modal rs-org-modal-md" : "rs-org-modal rs-org-modal-sm"}
    >
      <BoardOfStudiesModalBody formName={formName} form={form} isDeleteAction={isDeleteAction} />
    </NewCustomActionPopoverComponent>
  );
};

export default ActionPopover;
