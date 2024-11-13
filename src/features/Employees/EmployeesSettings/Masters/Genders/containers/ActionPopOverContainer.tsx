import React, { useEffect } from "react";
import { useState } from "react";
import { skipToken } from "@reduxjs/toolkit/query";

import GenderModalBody from "@/features/Employees/EmployeesSettings/Masters/Genders/components/GenderModalBody";

import {
  useDeletegenderMutation,
  useShowGendersQuery,
  useUpdateGenderMutation,
} from "@/features/Employees/EmployeesSettings/Masters/Genders/api";

import employeeApi from "@/features/Employees/EmployeesRecords/api";
import { useAppDispatch } from "@/redux/reduxHooks";

import { genderActionList } from "@/features/Employees/EmployeesSettings/Masters/Genders/utils";

import { DELETE, DELETE_GENDER_FORM, EDIT, EDIT_GENDER_FORM } from "@/features/Employees/EmployeesSettings/constants";
import {
  IActionPopoverContainerGenderProps,
  IGendersPayload,
} from "@/features/Employees/EmployeesSettings/Masters/employee_masters";
import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";
import { AntdForm } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";

const GenderActionPopOver: React.FC<IActionPopoverContainerGenderProps> = ({ item }) => {
  const dispatch = useAppDispatch();

  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const [selectedAction, setSelectedAction] = useState("");

  const isDeleteAction = selectedAction === DELETE;
  const isEditAction = selectedAction === EDIT;

  const formName = isDeleteAction ? DELETE_GENDER_FORM : EDIT_GENDER_FORM;

  const [updateGenderMutation] = useUpdateGenderMutation();
  const [deleteGenderMutation] = useDeletegenderMutation();
  const { data: showGender, refetch } = useShowGendersQuery(
    isModalOpen
      ? {
          uid: item.attributes.uid,
        }
      : skipToken,
  );

  const initialValues = showGender?.data?.attributes;
  const [form] = AntdForm.useForm();

  useEffect(() => {
    if (isModalOpen) {
      refetch();
    }
  }, [isModalOpen, refetch]);

  const handleOnUpdate = async (values: IGendersPayload) => {
    const response = await updateGenderMutation({ uid: item?.attributes.uid, genders: { org_gender: values } });
    const { data } = response;

    if (data?.success) {
      toggleModal();
      form.resetFields();
      dispatch(employeeApi.util.invalidateTags(["employeeDropdownList"]));
    }
  };
  const handleOnDelete = async () => {
    const response = await deleteGenderMutation(item.attributes.uid);

    const { data } = response;
    if (data?.success) {
      toggleModal();
      dispatch(employeeApi.util.invalidateTags(["employeeDropdownList"]));
    }
  };

  return (
    <NewCustomActionPopoverComponent
      formName={formName}
      form={form}
      isOpen={isOpen}
      selectedAction={selectedAction}
      togglePopoverOpen={togglePopoverOpen}
      setSelectedAction={setSelectedAction}
      width={700}
      actionListArray={genderActionList(item.attributes.is_editable ?? false, item.attributes.is_deleteable ?? false)}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      className={
        isDeleteAction
          ? "rs-org-modal rs-org-modal-sm scrollable-modal"
          : "rs-org-modal rs-org-modal-md scrollable-modal"
      }
    >
      {isModalOpen && (
        <GenderModalBody
          isEditAction={isEditAction}
          isDeleteAction={isDeleteAction}
          form={form}
          formName={formName}
          title={translator("employeeMasters.casteCategories.edit")}
          handleFormSubmit={isDeleteAction ? handleOnDelete : handleOnUpdate}
          initialValues={initialValues}
        />
      )}
    </NewCustomActionPopoverComponent>
  );
};

export default GenderActionPopOver;
