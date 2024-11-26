import React, { useEffect, useState } from "react";
import { skipToken } from "@reduxjs/toolkit/query";

import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";
import CourseCategoryModalBody from "@/features/Academics/CourseManagement/CourseMasters/CourseCategory/components/CourseCategoryModelBody";

import { AntdForm } from "@/core/AntdWrappers";
import {
  useUpdateCourseCategoryMutation,
  useDeleteCourseCategoryMutation,
  useShowCourseCategoryQuery,
  useListCourseCategoriesQuery,
} from "@/features/Academics/CourseManagement/CourseMasters/CourseCategory/api";

import { programActionList } from "@/features/Academics/CourseManagement/CourseMasters/CourseCategory/utils";

import {
  IActionPopoverContainerCourseCategoryProps,
  ICourseCategoriesPayload,
} from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";
import { DELETE, EDIT } from "@/features/Academics/CourseManagement/constants";
import { DELETE_FORM, UPDATE_FORM } from "@/features/Academics/CourseManagement/CourseMasters/CourseCategory/constant";

const CourseCategoryActionPopOver: React.FC<IActionPopoverContainerCourseCategoryProps> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState("");

  const isDeleteAction = selectedAction === DELETE;
  const isEditAction = selectedAction === EDIT;

  const formName = isDeleteAction ? DELETE_FORM : UPDATE_FORM;

  const [updateCourseCategoryMutation] = useUpdateCourseCategoryMutation();
  const [deleteCourseCategoryMutation] = useDeleteCourseCategoryMutation();

  const { data: fetchSubFacultiesDataFromCourseCategories } = useListCourseCategoriesQuery({});

  const { data, refetch } = useShowCourseCategoryQuery(isModalOpen ? { uid: item.attributes.uid } : skipToken);

  const initialValues = data?.data?.attributes;

  const [form] = AntdForm.useForm();

  const handleOnUpdate = async (values: ICourseCategoriesPayload) => {
    const response = await updateCourseCategoryMutation({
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
    const response = await deleteCourseCategoryMutation(item.attributes.uid);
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
      <CourseCategoryModalBody
        formName={formName}
        form={form}
        handleFormSubmit={isDeleteAction ? handleOnDelete : handleOnUpdate}
        initialValues={initialValues}
        isDeleteAction={isDeleteAction}
        isEditAction={isEditAction}
        subFaculties={fetchSubFacultiesDataFromCourseCategories?.sub_faculties}
      />
    </NewCustomActionPopoverComponent>
  );
};

export default CourseCategoryActionPopOver;
