import React, { useEffect, useState } from "react";

import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";

import { skipToken } from "@reduxjs/toolkit/query";
import { AntdForm } from "@/core/AntdWrappers";

import GeneralSessionModalBody from "../components/EditDeleteSessionModal";
import { IActionPopoverContainerCourseCategoryProps, ICourseCategory, ICourseCategoryType } from "../GeneralSession";
import { DELETE, DELETE_FORM, NAME, UPDATE_FORM } from "../constants";
import { useDeleteSessionMutation, useGetSessionQuery, useUpdateSessionMutation } from "../api";
import { IErrorResponse } from "@/features/Settings/settings";
import { initialValue, programActionList, updatedInitialValues } from "../utils";

const CourseCategoryActionPopOver: React.FC<IActionPopoverContainerCourseCategoryProps> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState("");
  const [initialValues, setInitialValues] = useState<ICourseCategoryType | undefined>(initialValue);

  const isDeleteAction = selectedAction === DELETE;
  const formName = isDeleteAction ? DELETE_FORM : UPDATE_FORM;

  const [updateCourseCategoryMutation] = useUpdateSessionMutation();
  const [deleteCourseCategoryMutation] = useDeleteSessionMutation();

  const { data, refetch } = useGetSessionQuery(isModalOpen ? { uid: item.attributes.uid } : skipToken);

  const showCourseCategory = data?.data?.attributes;

  const [form] = AntdForm.useForm();

  useEffect(() => {
    if (isModalOpen) {
      refetch();
    }
  }, [isModalOpen, refetch]);

  useEffect(() => {
    const newInitialValues = updatedInitialValues(showCourseCategory);
    setInitialValues(newInitialValues);

    form.setFieldsValue(newInitialValues);
  }, [showCourseCategory, form]);

  const handleOnUpdate = async (values: ICourseCategoryType) => {
    const courseCategoryData: ICourseCategory = {
      general_sessions: {
        name: values.name,
      },
    };

    const response = await updateCourseCategoryMutation({
      id: item.attributes.uid,
      data: courseCategoryData,
    });
    const { data } = response;

    if (data?.success) {
      toggleModal();
      form.resetFields();
    } else {
      const error = response.error as IErrorResponse;

      const fieldErrors = Object.entries(error.data).map(([field, errorMessages]) => ({
        name: NAME,
        errors: Array.isArray(errorMessages) ? errorMessages : [errorMessages as string],
      }));
      form.setFields(fieldErrors);
    }
  };

  const handleOnDelete = async () => {
    const response = await deleteCourseCategoryMutation(item.attributes.uid);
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
      <GeneralSessionModalBody
        formName={formName}
        form={form}
        handleFormSubmit={isDeleteAction ? handleOnDelete : handleOnUpdate}
        initialValues={initialValues}
        isDeleteAction={isDeleteAction}
      />
    </NewCustomActionPopoverComponent>
  );
};

export default CourseCategoryActionPopOver;
