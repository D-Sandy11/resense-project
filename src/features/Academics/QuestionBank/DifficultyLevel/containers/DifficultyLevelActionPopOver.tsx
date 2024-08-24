import React, { useState } from "react";

import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";

import { AntdForm } from "@/core/AntdWrappers";

import DifficultyLevelModalBody from "../components/DifficultyLevelModalBody";
import { DELETE, DIFFICULTY_LEVEL_DELETE_FORM } from "../../constant";
import { IDifficultyLevelApiResponseData } from "../../QuestionBank";
import { useDeleteDifficultyLevelMutation } from "../../api";
import { difficultyLevelActionList } from "../../utils";

export interface IActionPopoverContainerDifficultyLevelProps {
  item: IDifficultyLevelApiResponseData;
}

const DifficultyLevelActionPopOver: React.FC<IActionPopoverContainerDifficultyLevelProps> = ({ item }) => {
  const [selectedAction, setSelectedAction] = useState("");
  const isDeleteAction = selectedAction === DELETE;

  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [deleteDifficultyLevelMutation] = useDeleteDifficultyLevelMutation();

  const [form] = AntdForm.useForm();

  const handleOnDelete = async () => {
    const response = await deleteDifficultyLevelMutation(item.attributes.uid);
    const { data } = response;

    if (data?.success) {
      toggleModal();
    }
  };

  const togglePopoverOpen = () => setIsOpen(!isOpen);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  return (
    <NewCustomActionPopoverComponent
      formName={DIFFICULTY_LEVEL_DELETE_FORM}
      form={form}
      actionListArray={difficultyLevelActionList()}
      isOpen={isOpen}
      selectedAction={selectedAction}
      togglePopoverOpen={togglePopoverOpen}
      setSelectedAction={setSelectedAction}
      width={700}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      className={!isDeleteAction ? "rs-org-modal rs-org-modal-md" : "rs-org-modal rs-org-modal-sm"}
    >
      <DifficultyLevelModalBody
        formName={DIFFICULTY_LEVEL_DELETE_FORM}
        form={form}
        handleOnSubmit={handleOnDelete}
        initialValues={item.attributes}
        isDeleteAction={isDeleteAction}
      />
    </NewCustomActionPopoverComponent>
  );
};

export default DifficultyLevelActionPopOver;
