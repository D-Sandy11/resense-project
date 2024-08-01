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

import {
  initialValue,
  programActionList,
  updatedInitialValues,
} from "@/features/Academics/CourseManagement/CourseMasters/FinalResultToolType/utils";
import { DELETE } from "@/utils/constants/apiConstants";
import {
  DELETE_FORM,
  UPDATE_FORM,
} from "@/features/Academics/CourseManagement/CourseMasters/FinalResultToolType/constant";

import {
  IActionPopoverContainerResultToolTypeProps,
  IResultToolTypeType,
  IResultToolType,
} from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";

const ResultToolTypeActionPopOver: React.FC<IActionPopoverContainerResultToolTypeProps> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState("");
  const [initialValues, setInitialValues] = useState<IResultToolTypeType>(initialValue);

  const isDeleteAction = selectedAction === DELETE;
  const formName = isDeleteAction ? DELETE_FORM : UPDATE_FORM;

  const [updateResultToolTypeMutation] = useUpdateResultToolTypeMutation();
  const [deleteResultToolTypeMutation] = useDeleteResultToolTypeMutation();

  const { data, refetch } = useShowResultToolTypeQuery(isModalOpen ? { uid: item.attributes.uid } : skipToken);

  const showResultToolType = data?.data?.attributes;

  const [form] = AntdForm.useForm();

  useEffect(() => {
    if (isModalOpen) {
      refetch();
    }
  }, [isModalOpen, refetch]);

  useEffect(() => {
    const newInitialValues = updatedInitialValues(showResultToolType);
    setInitialValues(newInitialValues);

    form.setFieldsValue(newInitialValues);
  }, [showResultToolType, form]);

  const handleOnUpdate = async (values: IResultToolTypeType) => {
    const resultToolTypeData: IResultToolType = {
      tool_types: {
        name: values.name,
      },
    };

    const response = await updateResultToolTypeMutation({
      id: item.attributes.uid,
      data: resultToolTypeData,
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
      />
    </NewCustomActionPopoverComponent>
  );
};

export default ResultToolTypeActionPopOver;
