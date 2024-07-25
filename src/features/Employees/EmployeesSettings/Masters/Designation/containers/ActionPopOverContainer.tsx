import React, { useEffect } from "react";
import { useFormik } from "formik";
import { useState } from "react";
import { skipToken } from "@reduxjs/toolkit/query";

import DesignationModalBody from "@/features/Employees/EmployeesSettings/Masters/Designation/components/DesignationModalBody";

import CustomActionPopoverComponent from "@/shared/CustomActionPopover";
import ConfirmDeleteModal from "@/features/Employees/EmployeesSettings/Masters/ConfirmDeleteModal";

import {
  useDeleteDesignationMutation,
  useShowDesignationQuery,
  useUpdateDesignationMutation,
} from "@/features/Employees/EmployeesSettings/Masters/Designation/api";

import {
  designationInitialValues,
  designationValidationSchemas,
  programActionList,
} from "@/features/Employees/EmployeesSettings/Masters/Designation/utils";

import { DELETE, DESIGNATION_TYPE, EDIT } from "@/features/Employees/EmployeesSettings/constants";
import {
  IActionPopoverContainerDesignationProps,
  IDesignation,
  IDesignationType,
} from "@/features/Employees/EmployeesSettings/Masters/employee_masters";
import { useAppDispatch } from "@/redux/reduxHooks";
import employeeApi from "@/features/Employees/EmployeesRecords/api";

const ActionPopoverContainer: React.FC<IActionPopoverContainerDesignationProps> = ({ item }) => {
  const dispatch = useAppDispatch();

  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);
  const [selectedAction, setSelectedAction] = useState("");

  const isDeleteAction = selectedAction === DELETE;

  const [updateDesignationMutation] = useUpdateDesignationMutation();
  const [deleteDesignationMutation] = useDeleteDesignationMutation();
  const { data: showDesignation, refetch } = useShowDesignationQuery(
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

  const handleOnUpdate = async (values: IDesignationType) => {
    const designationData: IDesignation = {
      designation: {
        designation: values.designation,
      },
    };
    const response = await updateDesignationMutation({
      id: item.attributes.uid,
      data: designationData,
    });
    const { data } = response;

    if (data?.success) {
      toggleModal();
      formik.resetForm();
      dispatch(employeeApi.util.invalidateTags(["employeeDropdownList"]));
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

  const handleOnSubmit = (values: IDesignationType) => {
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
    initialValues: showDesignation
      ? { designation: showDesignation?.data?.attributes?.designation }
      : designationInitialValues,
    validationSchema: designationValidationSchemas,
    onSubmit: (values) => handleOnSubmit(values),
  });

  return (
    <CustomActionPopoverComponent
      formik={formik}
      actionListArray={programActionList(item.attributes.is_editable, item.attributes.is_deletable)}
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
        <ConfirmDeleteModal value={formik.values.designation} type={DESIGNATION_TYPE} />
      ) : (
        <DesignationModalBody formik={formik} />
      )}
    </CustomActionPopoverComponent>
  );
};

export default ActionPopoverContainer;
