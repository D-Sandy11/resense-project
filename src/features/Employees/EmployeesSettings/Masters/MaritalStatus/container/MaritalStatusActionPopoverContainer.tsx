import React, { useEffect, useState } from "react";

import {
  IMaritalStatusActionPopoverContainer,
  IMaritalStatusPayload,
} from "@/features/Employees/EmployeesSettings/Masters/MaritalStatus/MaritalStatus";

import { AntdForm } from "@/core/AntdWrappers";

import {
  DELETE,
  DELETE_FORM,
  EDIT,
  UPDATE_FORM,
} from "@/features/Employees/EmployeesSettings/Masters/MaritalStatus/constants";

import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";

import translator from "@/i18n/translator";

import MaritalStatusModalBody from "@/features/Employees/EmployeesSettings/Masters/MaritalStatus/component/MaritalStatusModalBody";
import {
  useDeleteMaritalStatusMutation,
  useFetchSingleMaritalStatusQuery,
  useUpdateMaritalStatusMutation,
} from "@/features/Employees/EmployeesSettings/Masters/MaritalStatus/api";

import { skipToken } from "@reduxjs/toolkit/query";

const MaritalStatusActionPopoverContainer: React.FC<IMaritalStatusActionPopoverContainer> = ({ item, actionList }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState("");

  const isDeleteAction = selectedAction === DELETE;
  const isEditAction = selectedAction === EDIT;

  const formName = isDeleteAction ? DELETE_FORM : UPDATE_FORM;

  const togglePopoverOpen = () => setIsOpen(!isOpen);
  const toggleModal = () => setIsModalOpen(!isModalOpen);
  const { data, refetch: refetchMaritalStatus } = useFetchSingleMaritalStatusQuery(
    isModalOpen ? { uid: item.attributes.uid } : skipToken,
  );

  const [updateMaritalStatus] = useUpdateMaritalStatusMutation();
  const [deleteMaritalStatus] = useDeleteMaritalStatusMutation();

  const initialValues = data?.data?.attributes;

  const [form] = AntdForm.useForm();

  useEffect(() => {
    if (isModalOpen) {
      refetchMaritalStatus();
    }
  }, [isModalOpen, refetchMaritalStatus]);

  const handleOnUpdate = async (values: IMaritalStatusPayload) => {
    const response = await updateMaritalStatus({ uid: item?.attributes?.uid, marital_status: values });
    const { data } = response;
    if (data?.success) {
      toggleModal();
    }
  };

  const handleOnDelete = async () => {
    try {
      const response = await deleteMaritalStatus(item.attributes.uid);
      if (response.data?.success) {
        toggleModal();
      }
    } catch (error) {
      console.error("Error during marital status deletion:", error);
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
      actionListArray={actionList}
      isModalOpen={isModalOpen}
      toggleModal={toggleModal}
      className={
        isDeleteAction
          ? "rs-org-modal rs-org-modal-sm scrollable-modal"
          : "rs-org-modal rs-org-modal-md scrollable-modal"
      }
    >
      {isModalOpen && (
        <MaritalStatusModalBody
          isEditAction={isEditAction}
          isDeleteAction={isDeleteAction}
          form={form}
          formName={formName}
          title={translator("employeeMasters.maritalStatus.edit")}
          handleFormSubmit={isDeleteAction ? handleOnDelete : handleOnUpdate}
          initialValues={initialValues}
        />
      )}
    </NewCustomActionPopoverComponent>
  );
};

export default MaritalStatusActionPopoverContainer;
