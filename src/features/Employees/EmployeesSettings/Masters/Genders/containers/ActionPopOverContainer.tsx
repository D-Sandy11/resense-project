import React, { useEffect } from "react";
import { useFormik } from "formik";
import { useState } from "react";
import { skipToken } from "@reduxjs/toolkit/query";

import GenderModalBody from "@/features/Employees/EmployeesSettings/Masters/Genders/components/GenderModalBody";

import {
  useDeletegenderMutation,
  useShowGendersQuery,
  useUpdateGenderMutation,
} from "@/features/Employees/EmployeesSettings/Masters/Genders/api";
import CustomActionPopoverComponent from "@/shared/CustomActionPopover";
import ConfirmDeleteModal from "@/features/Employees/EmployeesSettings/Masters/ConfirmDeleteModal";
import employeeApi from "@/features/Employees/EmployeesRecords/api";
import { useAppDispatch } from "@/redux/reduxHooks";

import {
  genderInitialValues,
  genderValidationSchemas,
  programActionList,
} from "@/features/Employees/EmployeesSettings/Masters/Genders/utils";

import { DELETE, EDIT, GENDER } from "@/features/Employees/EmployeesSettings/constants";
import {
  IActionPopoverContainerGenderProps,
  IGender,
  IGenderType,
} from "@/features/Employees/EmployeesSettings/Masters/employee_masters";

const GenderActionPopOver: React.FC<IActionPopoverContainerGenderProps> = ({ item }) => {
  const dispatch = useAppDispatch();

  const [isOpen, setIsOpen] = useState(false);
  const togglePopoverOpen = () => setIsOpen(!isOpen);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);
  const [selectedAction, setSelectedAction] = useState("");

  const isDeleteAction = selectedAction === DELETE;

  const [updateGenderMutation] = useUpdateGenderMutation();
  const [deleteGenderMutation] = useDeletegenderMutation();
  const { data: showGender, refetch } = useShowGendersQuery(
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

  const handleOnUpdate = async (values: IGenderType) => {
    const genderData: IGender = {
      org_gender: {
        gender: values.gender,
      },
    };
    const response = await updateGenderMutation({
      id: item.attributes.uid,
      data: genderData,
    });
    const { data } = response;

    if (data?.success) {
      toggleModal();
      formik.resetForm();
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

  const handleOnSubmit = (values: IGenderType) => {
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
    initialValues: showGender ? { gender: showGender?.data?.attributes?.gender } : genderInitialValues,
    validationSchema: genderValidationSchemas,
    onSubmit: (values) => handleOnSubmit(values),
  });

  return (
    <CustomActionPopoverComponent
      formik={formik}
      actionListArray={programActionList(item.attributes.is_editable, item.attributes.is_removable)}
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
        <ConfirmDeleteModal value={formik.values.gender} type={GENDER} />
      ) : (
        <GenderModalBody formik={formik} />
      )}
    </CustomActionPopoverComponent>
  );
};

export default GenderActionPopOver;
