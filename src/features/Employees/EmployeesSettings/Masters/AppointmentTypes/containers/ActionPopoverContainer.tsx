import React, { useEffect } from "react";
import { useFormik } from "formik";
import { useState } from "react";
import { skipToken } from "@reduxjs/toolkit/query";

import AppointmentModalBody from "@/features/Employees/EmployeesSettings/Masters/AppointmentTypes/components/AppointmentModalBody";

import CustomActionPopoverComponent from "@/shared/CustomActionPopover";
import ConfirmDeleteModal from "@/features/Employees/EmployeesSettings/Masters/ConfirmDeleteModal";

import {
  useDeleteAppointmentTypeMutation,
  useShowAppointmentTypeQuery,
  useUpdateAppointmentTypeMutation,
} from "@/features/Employees/EmployeesSettings/Masters/AppointmentTypes/api";

import {
  appointmentInitialValues,
  appointmentValidationSchemas,
  programActionList,
} from "@/features/Employees/EmployeesSettings/Masters/AppointmentTypes/utils";

import { APPOINTMENT, DELETE, EDIT } from "@/features/Employees/EmployeesSettings/constants";

import {
  IActionPopoverContainerAppointmentProps,
  IAppointment,
  IAppointmentType,
} from "@/features/Employees/EmployeesSettings/Masters/employee_masters";
import { useAppDispatch } from "@/redux/reduxHooks";
import employeeApi from "@/features/Employees/EmployeesRecords/api";

const ActionPopoverContainer: React.FC<IActionPopoverContainerAppointmentProps> = ({ item }) => {
  const dispatch = useAppDispatch();

  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);
  const [selectedAction, setSelectedAction] = useState("");

  const isDeleteAction = selectedAction === DELETE;

  const [updateAppointmentMutation] = useUpdateAppointmentTypeMutation();
  const [deleteAppointmentMutation] = useDeleteAppointmentTypeMutation();

  const { data: showApoointmentData, refetch } = useShowAppointmentTypeQuery(
    isModalOpen
      ? {
          uid: item.attributes.uid,
        }
      : skipToken,
  );

  useEffect(() => {
    if (isModalOpen) {
      refetch();
    }
  }, [isModalOpen, refetch]);

  const handleOnUpdate = async (values: IAppointmentType) => {
    const appointmentData: IAppointment = {
      appointment_type: {
        appt_type: values.appt_type,
      },
    };
    const response = await updateAppointmentMutation({
      id: item.attributes.uid,
      data: appointmentData,
    });
    const { data } = response;

    if (data?.success) {
      toggleModal();
      formik.resetForm();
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

  const handleOnSubmit = (values: IAppointmentType) => {
    switch (selectedAction) {
      case EDIT:
        return handleOnUpdate(values);
      case DELETE:
        return handleOnDelete();
      default:
        break;
    }
  };

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: showApoointmentData
      ? { appt_type: showApoointmentData?.data?.attributes?.appt_type }
      : appointmentInitialValues,
    validationSchema: appointmentValidationSchemas,
    onSubmit: (values) => handleOnSubmit(values),
  });

  return (
    <CustomActionPopoverComponent
      formik={formik}
      actionListArray={programActionList(item.attributes.is_removable)}
      isOpen={isOpen}
      selectedAction={selectedAction}
      togglePopoverOpen={togglePopoverOpen}
      setSelectedAction={setSelectedAction}
      width={700}
      isModalOpen={isModalOpen}
      isPrimaryButtonDisabled={!isDeleteAction && !(formik.isValid && formik.dirty)}
      toggleModal={toggleModal}
      className="rs-org-modal rs-org-modal-md"
    >
      {isDeleteAction ? (
        <ConfirmDeleteModal value={formik.values.appt_type} type={APPOINTMENT} />
      ) : (
        <AppointmentModalBody formik={formik} />
      )}
    </CustomActionPopoverComponent>
  );
};

export default ActionPopoverContainer;
