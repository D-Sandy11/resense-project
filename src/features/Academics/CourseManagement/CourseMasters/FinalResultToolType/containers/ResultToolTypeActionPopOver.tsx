import React, { useEffect, useState } from "react";

import ResultToolTypeModalBody from "@/features/Academics/CourseManagement/CourseMasters/FinalResultToolType/components/ResultToolTypeModalBody";

import { AntdForm } from "@/core/AntdWrappers";
import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";
import { skipToken } from "@reduxjs/toolkit/query";
import {
  useUpdateResultToolTypeMutation,
  useDeleteResultToolTypeMutation,
  useShowResultToolTypeQuery,
} from "@/features/Academics/CourseManagement/CourseMasters/FinalResultToolType/api";

import { programActionList } from "@/features/Academics/CourseManagement/CourseMasters/FinalResultToolType/utils";

import {
  DELETE_FORM,
  UPDATE_FORM,
} from "@/features/Academics/CourseManagement/CourseMasters/FinalResultToolType/constant";

import {
  IActionPopoverContainerResultToolTypeProps,
  IResultToolTypePayload,
} from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";
import { DELETE, EDIT } from "@/features/Settings/constants";

const ResultToolTypeActionPopOver: React.FC<IActionPopoverContainerResultToolTypeProps> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState("");

  const isDeleteAction = selectedAction === DELETE;
  const isEditAction = selectedAction === EDIT;
  const formName = isDeleteAction ? DELETE_FORM : UPDATE_FORM;

  const [updateResultToolTypeMutation] = useUpdateResultToolTypeMutation();
  const [deleteResultToolTypeMutation] = useDeleteResultToolTypeMutation();

  const { data, refetch } = useShowResultToolTypeQuery(isModalOpen ? { uid: item.attributes.uid } : skipToken);

  const initialValues = data?.data?.attributes;

  const [form] = AntdForm.useForm();

  const handleOnUpdate = async (values: IResultToolTypePayload) => {
    const response = await updateResultToolTypeMutation({
      id: item.attributes.uid,
      data: values,
    });

    const { data } = response;

    if (data?.success) {
      toggleModal();
      form.resetFields();
    }
  };

  const handleOnDelete = async () => {
    const response = await deleteResultToolTypeMutation(item.attributes.uid);
    const { data } = response;

    if (data?.success) {
      toggleModal();
    }
  };

  const togglePopoverOpen = () => setIsOpen(!isOpen);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  useEffect(() => {
    if (isModalOpen) {
      refetch();
    }
  }, [isModalOpen, refetch]);

  return (
    <NewCustomActionPopoverComponent
      formName={formName}
      form={form}
      actionListArray={programActionList()}
      isOpen={isOpen}
      selectedAction={selectedAction}
      togglePopoverOpen={togglePopoverOpen}
      setSelectedAction={setSelectedAction}
      width={700}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      className={!isDeleteAction ? "rs-org-modal rs-org-modal-md" : "rs-org-modal rs-org-modal-sm"}
    >
      <ResultToolTypeModalBody
        formName={formName}
        form={form}
        handleFormSubmit={isDeleteAction ? handleOnDelete : handleOnUpdate}
        initialValues={initialValues}
        isDeleteAction={isDeleteAction}
        isEditAction={isEditAction}
      />
    </NewCustomActionPopoverComponent>
  );
};

export default ResultToolTypeActionPopOver;
