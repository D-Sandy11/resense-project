import React, { useEffect, useState } from "react";

import {
  useFetchSingleSalutationQuery,
  useDeleteSalutationMutation,
  useUpdateSalutationMutation,
} from "@/features/Employees/EmployeesSettings/Masters/Salutations/api";

import { skipToken } from "@reduxjs/toolkit/query";
import { AntdForm } from "@/core/AntdWrappers";

import {
  ISalutationActionPopoverContainer,
  ISalutationsPayload,
} from "@/features/Employees/EmployeesSettings/Masters/Salutations/Salutations";

import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";
import SalutationsModalBody from "@/features/Employees/EmployeesSettings/Masters/Salutations/component/SalutationsModalBody";

import {
  DELETE,
  DELETE_FORM,
  EDIT,
  UPDATE_FORM,
} from "@/features/Employees/EmployeesSettings/Masters/Salutations/constants";
import translator from "@/i18n/translator";

const SalutationActionPopoverContainer: React.FC<ISalutationActionPopoverContainer> = ({ item, actionList }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState("");

  const isDeleteAction = selectedAction === DELETE;
  const isEditAction = selectedAction === EDIT;

  const formName = isDeleteAction ? DELETE_FORM : UPDATE_FORM;
  const [form] = AntdForm.useForm();

  const { data, refetch: refetchSalutation } = useFetchSingleSalutationQuery(
    isModalOpen && item?.attributes?.uid ? { uid: item.attributes.uid || "" } : skipToken,
  );

  const togglePopoverOpen = () => setIsOpen(!isOpen);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const [updateSalutation] = useUpdateSalutationMutation();
  const [deleteSalutation] = useDeleteSalutationMutation();

  const initialValues = data?.data.attributes;

  const handleOnUpdate = async (values: ISalutationsPayload) => {
    const response = await updateSalutation({ uid: item?.attributes?.uid, salutation: values });
    const { data } = response;
    if (data?.success) {
      toggleModal();
    }
  };

  const handleOnDelete = async () => {
    try {
      const response = await deleteSalutation(item.attributes.uid || "");

      if (response.data?.success) {
        toggleModal();
      }
    } catch (error) {
      console.error("Error during tool deletion:", error);
    }
  };

  useEffect(() => {
    if (isModalOpen) {
      refetchSalutation();
    }
  }, [isModalOpen, refetchSalutation]);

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
        <SalutationsModalBody
          isEditAction={isEditAction}
          isDeleteAction={isDeleteAction}
          form={form}
          initialValues={initialValues}
          formName={formName}
          title={translator("employeeMasters.salutations.create")}
          handleFormSubmit={isDeleteAction ? handleOnDelete : handleOnUpdate}
        />
      )}
    </NewCustomActionPopoverComponent>
  );
};

export default SalutationActionPopoverContainer;
