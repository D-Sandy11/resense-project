import React, { useEffect, useState } from "react";

import ElectiveSpecializationModalBody from "@/features/Academics/CourseManagement/CourseMasters/ElectiveSpecialization/components/ElectiveSpecializationModalBody";

import { skipToken } from "@reduxjs/toolkit/query";
import { AntdForm } from "@/core/AntdWrappers";
import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";

import {
  useDeleteElectiveSpecializationMutation,
  useListElectiveSpecializationQuery,
  useShowElectiveSpecializationQuery,
  useUpdateElectiveSpecializationMutation,
} from "@/features/Academics/CourseManagement/CourseMasters/ElectiveSpecialization/api";
import { programActionList } from "@/features/Academics/CourseManagement/CourseMasters/ElectiveSpecialization/utils";

import { DELETE, EDIT } from "@/features/Employees/EmployeesSettings/constants";
import {
  DELETE_FORM,
  UPDATE_FORM,
} from "@/features/Academics/CourseManagement/CourseMasters/ElectiveSpecialization/constant";
import {
  IActionPopoverContainerElectiveSpecializationProps,
  IElectiveSpecializationPayload,
} from "@/features/Academics/CourseManagement/CourseMasters/courseMaster";

const ElectiveSpecializationActionPopOver: React.FC<IActionPopoverContainerElectiveSpecializationProps> = ({
  item,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState("");

  const isDeleteAction = selectedAction === DELETE;
  const isEditAction = selectedAction === EDIT;
  const formName = isDeleteAction ? DELETE_FORM : UPDATE_FORM;

  const [updateElectiveSpecializationMutation] = useUpdateElectiveSpecializationMutation();
  const [deleteElectiveSpecializationMutation] = useDeleteElectiveSpecializationMutation();

  const { data: fetchSubFacultiesDataFromElectiveSpecializationData } = useListElectiveSpecializationQuery({});

  const { data, refetch } = useShowElectiveSpecializationQuery(isModalOpen ? { uid: item.attributes.uid } : skipToken);

  const initialValues = data?.data?.attributes;

  const [form] = AntdForm.useForm();

  useEffect(() => {
    if (isModalOpen) {
      refetch();
    }
  }, [isModalOpen, refetch]);

  const handleOnUpdate = async (values: IElectiveSpecializationPayload) => {
    const response = await updateElectiveSpecializationMutation({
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
    const response = await deleteElectiveSpecializationMutation(item.attributes.uid);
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
      <ElectiveSpecializationModalBody
        formName={formName}
        form={form}
        handleFormSubmit={isDeleteAction ? handleOnDelete : handleOnUpdate}
        initialValues={initialValues}
        sub_faculties={fetchSubFacultiesDataFromElectiveSpecializationData?.sub_faculties}
        isDeleteAction={isDeleteAction}
        isEditAction={isEditAction}
      />
    </NewCustomActionPopoverComponent>
  );
};

export default ElectiveSpecializationActionPopOver;
