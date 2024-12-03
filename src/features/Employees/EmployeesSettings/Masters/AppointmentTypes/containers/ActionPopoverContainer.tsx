import React, { useEffect } from "react";
import { useState } from "react";
import { skipToken } from "@reduxjs/toolkit/query";
import { useAppDispatch } from "@/redux/reduxHooks";

import AppointmentModalBody from "@/features/Employees/EmployeesSettings/Masters/AppointmentTypes/components/AppointmentModalBody";

import {
  useDeleteAppointmentTypeMutation,
  useShowAppointmentTypeQuery,
  useUpdateAppointmentTypeMutation,
} from "@/features/Employees/EmployeesSettings/Masters/AppointmentTypes/api";

import { appointmentTypesActionList } from "@/features/Employees/EmployeesSettings/Masters/AppointmentTypes/utils";

import {
  DELETE,
  DELETE_APPOINTMENT_TYPES_FORM,
  EDIT,
  EDIT_APPOINTMENT_TYPES_FORM,
} from "@/features/Employees/EmployeesSettings/constants";

import {
  IActionPopoverContainerAppointmentProps,
  IAppointmentType,
} from "@/features/Employees/EmployeesSettings/Masters/employee_masters";

import employeeApi from "@/features/Employees/EmployeesRecords/api";
import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";
import { AntdForm } from "@/core/AntdWrappers";
import translator from "@/i18n/translator";

const ActionPopoverContainer: React.FC<IActionPopoverContainerAppointmentProps> = ({ item }) => {
  const dispatch = useAppDispatch();

  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);
  const [selectedAction, setSelectedAction] = useState("");

  const isDeleteAction = selectedAction === DELETE;
  const isEditAction = selectedAction === EDIT;

  const formName = isDeleteAction ? DELETE_APPOINTMENT_TYPES_FORM : EDIT_APPOINTMENT_TYPES_FORM;

  const [updateAppointmentMutation] = useUpdateAppointmentTypeMutation();
  const [deleteAppointmentMutation] = useDeleteAppointmentTypeMutation();
  const { data: showAppointmentData, refetch } = useShowAppointmentTypeQuery(
    isModalOpen
      ? {
          uid: item.attributes.uid,
        }
      : skipToken,
  );

  const initialValues = showAppointmentData?.data?.attributes;
  const [form] = AntdForm.useForm();

  useEffect(() => {
    if (isModalOpen) {
      refetch();
    }
  }, [isModalOpen, refetch]);

  const handleOnUpdate = async (values: { appointment_types: IAppointmentType[] }) => {
    const response = await updateAppointmentMutation({
      id: item.attributes.uid,
      data: { appointment_type: values },
    });
    const { data } = response;

    if (data?.success) {
      toggleModal();
      form.resetFields();
      dispatch(employeeApi.util.invalidateTags(["employeeDropdownList"]));
    }
  };

  const handleOnDelete = async () => {
    const response = await deleteAppointmentMutation(item.attributes.uid);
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
      actionListArray={appointmentTypesActionList(item.attributes.is_deleteable ?? false)}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      className={
        isDeleteAction
          ? "rs-org-modal rs-org-modal-sm scrollable-modal"
          : "rs-org-modal rs-org-modal-md scrollable-modal"
      }
    >
      {isModalOpen && (
        <AppointmentModalBody
          isEditAction={isEditAction}
          isDeleteAction={isDeleteAction}
          form={form}
          formName={formName}
          title={translator("employeeMasters.appointments.editModalTitle")}
          handleFormSubmit={isDeleteAction ? handleOnDelete : handleOnUpdate}
          initialValues={initialValues}
        />
      )}
    </NewCustomActionPopoverComponent>
  );
};

export default ActionPopoverContainer;
