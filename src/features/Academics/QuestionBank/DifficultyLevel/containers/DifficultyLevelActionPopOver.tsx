import React, { useState } from "react";

import DifficultyLevelModalBody from "@/features/Academics/QuestionBank/DifficultyLevel/components/DifficultyLevelModalBody.tsx";

import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";
import { AntdForm } from "@/core/AntdWrappers";

import { useDeleteDifficultyLevelMutation } from "@/features/Academics/QuestionBank/api.ts";
import { difficultyLevelActionList } from "@/features/Academics/QuestionBank/utils.tsx";

import { DELETE, DIFFICULTY_LEVEL_DELETE_FORM } from "@/features/Academics/QuestionBank/constant.ts";
import { IDifficultyLevelApiResponseData } from "@/features/Academics/QuestionBank/QuestionBank";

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
      actionListArray={difficultyLevelActionList(item.attributes.is_deletable)}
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
