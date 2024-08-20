import React, { useEffect, useState } from "react";

import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";

import { skipToken } from "@reduxjs/toolkit/query";
import { AntdForm } from "@/core/AntdWrappers";
import {
  useUpdateCourseCategoryMutation,
  useDeleteCourseCategoryMutation,
  useShowCourseCategoryQuery,
} from "@/features/Academics/CourseManagement/CourseMasters/CourseCategory/api";

import {
  initialValue,
  updatedInitialValues,
} from "@/features/Academics/CourseManagement/CourseMasters/CourseCategory/utils";

import { toolsActionList } from "../utils";

import { ICourseCategory, ICourseCategoryType } from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";
import { DELETE } from "@/features/Academics/CourseManagement/constants";
import { DELETE_FORM, UPDATE_FORM } from "@/features/Academics/CourseManagement/CourseMasters/CourseCategory/constant";
import ToolsModalBody from "../components/ToolsModalBody";
import { IToolsActionPopoverContainer } from "../Tools";

const ToolsActionPopoverContainer: React.FC<IToolsActionPopoverContainer> = ({ item }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState("");
  const [initialValues, setInitialValues] = useState<ICourseCategoryType | undefined>(initialValue);

  const isDeleteAction = selectedAction === DELETE;
  const formName = isDeleteAction ? DELETE_FORM : UPDATE_FORM;

  const [updateCourseCategoryMutation] = useUpdateCourseCategoryMutation();
  const [deleteCourseCategoryMutation] = useDeleteCourseCategoryMutation();

  const { data, refetch } = useShowCourseCategoryQuery(isModalOpen ? { uid: item.attributes.uid } : skipToken);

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
      course_category: {
        name: values.name,
        subfaculty_key: values.subfaculty_key,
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
      actionListArray={toolsActionList}
      isOpen={isOpen}
      selectedAction={selectedAction}
      togglePopoverOpen={togglePopoverOpen}
      setSelectedAction={setSelectedAction}
      width={700}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      className={!isDeleteAction ? "rs-org-modal rs-org-modal-md" : "rs-org-modal rs-org-modal-sm"}
    >
      <ToolsModalBody
        formName={formName}
        form={form}
        handleFormSubmit={isDeleteAction ? handleOnDelete : handleOnUpdate}
        initialValues={initialValues}
        isDeleteAction={isDeleteAction}
      />
    </NewCustomActionPopoverComponent>
  );
};

export default ToolsActionPopoverContainer;
