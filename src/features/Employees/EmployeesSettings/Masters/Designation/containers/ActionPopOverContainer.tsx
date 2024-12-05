import React, { useEffect } from "react";
import { useState } from "react";
import { skipToken } from "@reduxjs/toolkit/query";

import DesignationModalBody from "@/features/Employees/EmployeesSettings/Masters/Designation/components/DesignationModalBody";

import {
  useDeleteDesignationMutation,
  useShowDesignationQuery,
  useUpdateDesignationMutation,
} from "@/features/Employees/EmployeesSettings/Masters/Designation/api";

import { programActionList } from "@/features/Employees/EmployeesSettings/Masters/Designation/utils";

import {
  DELETE,
  DELETE_DESIGNATION_FORM,
  EDIT,
  EDIT_DESIGNATION_FORM,
} from "@/features/Employees/EmployeesSettings/constants";
import {
  IActionPopoverContainerDesignationProps,
  IDesignationPayload,
  IErrorResponse,
} from "@/features/Employees/EmployeesSettings/Masters/employee_masters";
import { useAppDispatch } from "@/redux/reduxHooks";
import employeeApi from "@/features/Employees/EmployeesRecords/api";
import { AntdForm } from "@/core/AntdWrappers";
import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";
import translator from "@/i18n/translator";

const ActionPopoverContainer: React.FC<IActionPopoverContainerDesignationProps> = ({ item }) => {
  const dispatch = useAppDispatch();

  const [form] = AntdForm.useForm();
  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);
  const [selectedAction, setSelectedAction] = useState("");

  const isDeleteAction = selectedAction === DELETE;
  const isEditAction = selectedAction === EDIT;

  const formName = isDeleteAction ? DELETE_DESIGNATION_FORM : EDIT_DESIGNATION_FORM;

  const [updateDesignationMutation] = useUpdateDesignationMutation();
  const [deleteDesignationMutation] = useDeleteDesignationMutation();
  const { data: showDesignation, refetch } = useShowDesignationQuery(
    isModalOpen
      ? {
          uid: item.attributes.uid,
        }
      : skipToken,
  );

  const initialValues = showDesignation?.data.attributes;

  const handleOnUpdate = async (values: IDesignationPayload) => {
    const response = await updateDesignationMutation({
      id: item.attributes.uid,
      data: values,
    });
    const { data } = response;

    if (data?.success) {
      toggleModal();
      form.resetFields();
      dispatch(employeeApi.util.invalidateTags(["employeeDropdownList"]));
    } else {
      const error = response.error as IErrorResponse;

      const fieldErrors = Object.entries(error.data).map(([field, errorMessages]) => ({
        name: field,
        errors: Array.isArray(errorMessages) ? errorMessages : [errorMessages as string],
      }));
      form.setFields(fieldErrors);
    }
  };

  const handleOnDelete = async () => {
    const response = await deleteDesignationMutation(item.attributes.uid);
    const { data } = response;

    if (data?.success) {
      toggleModal();
      dispatch(employeeApi.util.invalidateTags(["employeeDropdownList"]));
    }
  };

  useEffect(() => {
    if (isModalOpen) {
      refetch();
    }
  }, [isModalOpen, refetch]);

  return (
    <NewCustomActionPopoverComponent
      formName={formName}
      form={form}
      isOpen={isOpen}
      selectedAction={selectedAction}
      togglePopoverOpen={togglePopoverOpen}
      setSelectedAction={setSelectedAction}
      width={700}
      actionListArray={programActionList(item.attributes.is_editable, item.attributes.is_deleteable)}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      className={
        isDeleteAction
          ? "rs-org-modal rs-org-modal-sm scrollable-modal"
          : "rs-org-modal rs-org-modal-md scrollable-modal"
      }
    >
      {isModalOpen && (
        <DesignationModalBody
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

export default ActionPopoverContainer;
