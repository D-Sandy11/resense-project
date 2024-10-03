import React, { useEffect, useState } from "react";

import DifficultyLevelModalBody from "@/features/Academics/QuestionBank/DifficultyLevel/components/DifficultyLevelModalBody.tsx";

import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";
import { AntdForm } from "@/core/AntdWrappers";

import {
  useDeleteDifficultyLevelMutation,
  useShowDifficultyLevelQuery,
  useUpdateDifficultyLevelMutation,
} from "@/features/Academics/QuestionBank/api.ts";
import {
  difficultyLevelActionList,
  difficultyLevelnitialValue,
  updatedDifficultyLevelInitialValues,
} from "@/features/Academics/QuestionBank/utils.tsx";

import { DELETE, DIFFICULTY_LEVEL_DELETE_FORM } from "@/features/Academics/QuestionBank/constant.ts";
import {
  IDifficultyLevelApiResponseAttributes,
  IDifficultyLevelApiResponseData,
  IDifficultyLevelEditApiRequestData,
} from "@/features/Academics/QuestionBank/QuestionBank";
import { skipToken } from "@reduxjs/toolkit/query";

export interface IActionPopoverContainerDifficultyLevelProps {
  item: IDifficultyLevelApiResponseData;
}

const DifficultyLevelActionPopOver: React.FC<IActionPopoverContainerDifficultyLevelProps> = ({ item }) => {
  const [selectedAction, setSelectedAction] = useState("");
  const isDeleteAction = selectedAction === DELETE;
  const [initialValues, setInitialValues] = useState<IDifficultyLevelApiResponseAttributes>(difficultyLevelnitialValue);

  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [updateDifficultyLevelMutation] = useUpdateDifficultyLevelMutation();
  const [deleteDifficultyLevelMutation] = useDeleteDifficultyLevelMutation();

  const { data, refetch } = useShowDifficultyLevelQuery(isModalOpen ? { uid: item.attributes.uid } : skipToken);

  const showDifficultyLevel = data?.data?.attributes;

  const [form] = AntdForm.useForm();

  useEffect(() => {
    if (isModalOpen) {
      refetch();
    }
  }, [isModalOpen, refetch]);

  useEffect(() => {
    const newInitialValues = updatedDifficultyLevelInitialValues(showDifficultyLevel ?? initialValues);
    setInitialValues(newInitialValues);

    form.setFieldsValue(newInitialValues);
  }, [showDifficultyLevel, form]);

  const handleOnDelete = async () => {
    const response = await deleteDifficultyLevelMutation(item.attributes.uid);
    const { data } = response;

    if (data?.success) {
      toggleModal();
    }
  };

  const handleOnUpdate = async (values: IDifficultyLevelApiResponseAttributes) => {
    const difficultyLevelData: IDifficultyLevelEditApiRequestData = {
      difficulty_level: {
        name: values.name,
      },
    };

    const response = await updateDifficultyLevelMutation({
      id: item.attributes.uid ?? "",
      data: difficultyLevelData,
    });
    const { data } = response;

    if (data?.success) {
      toggleModal();
      form.resetFields();
    }
  };

  const togglePopoverOpen = () => setIsOpen(!isOpen);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  return (
    <NewCustomActionPopoverComponent
      formName={DIFFICULTY_LEVEL_DELETE_FORM}
      form={form}
      actionListArray={difficultyLevelActionList(item.attributes?.is_deletable ?? true)}
      isOpen={isOpen}
      selectedAction={selectedAction}
      togglePopoverOpen={togglePopoverOpen}
      setSelectedAction={setSelectedAction}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      className={!isDeleteAction ? "rs-org-modal rs-org-modal-md" : "rs-org-modal rs-org-modal-sm"}
    >
      <DifficultyLevelModalBody
        formName={DIFFICULTY_LEVEL_DELETE_FORM}
        form={form}
        handleOnSubmit={isDeleteAction ? handleOnDelete : handleOnUpdate}
        initialValues={initialValues}
        isDeleteAction={isDeleteAction}
      />
    </NewCustomActionPopoverComponent>
  );
};

export default DifficultyLevelActionPopOver;
