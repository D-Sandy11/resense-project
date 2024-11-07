import React, { useEffect, useState } from "react";
import {
  IMotherTongueActionPopoverContainer,
  IMotherTonguesPayload,
} from "@/features/Employees/EmployeesSettings/Masters/MotherTongues/MotherTongues";
import { AntdForm } from "@/core/AntdWrappers";
import {
  DELETE,
  DELETE_FORM,
  EDIT,
  UPDATE_FORM,
} from "@/features/Employees/EmployeesSettings/Masters/MotherTongues/constants";
import NewCustomActionPopoverComponent from "@/shared/NewCustomActionPopover";
import MotherTonguesModalBody from "@/features/Employees/EmployeesSettings/Masters/MotherTongues/component/MotherTonguesModalBody";
import translator from "@/i18n/translator";
import {
  useDeleteMotherTongueMutation,
  useFetchSingleMotherTongueQuery,
  useUpdateMotherTongueMutation,
} from "@/features/Employees/EmployeesSettings/Masters/MotherTongues/api";
import { skipToken } from "@reduxjs/toolkit/query";

const MotherTongueActionPopoverContainer: React.FC<IMotherTongueActionPopoverContainer> = ({ item, actionList }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAction, setSelectedAction] = useState("");

  const isDeleteAction = selectedAction === DELETE;
  const isEditAction = selectedAction === EDIT;

  const formName = isDeleteAction ? DELETE_FORM : UPDATE_FORM;

  const togglePopoverOpen = () => setIsOpen(!isOpen);
  const toggleModal = () => setIsModalOpen(!isModalOpen);
  const { data, refetch: refetchMotherTongue } = useFetchSingleMotherTongueQuery(
    isModalOpen ? { uid: item.attributes.uid } : skipToken,
  );

  const [updateMotherTongue] = useUpdateMotherTongueMutation();
  const [deleteMotherTongue] = useDeleteMotherTongueMutation();

  const initialValues = data?.data?.attributes;

  const [form] = AntdForm.useForm();

  const handleOnUpdate = async (values: IMotherTonguesPayload) => {
    const response = await updateMotherTongue({ uid: item?.attributes?.uid, mother_tongue: values });
    const { data } = response;
    if (data?.success) {
      toggleModal();
    }
  };

  const handleOnDelete = async () => {
    try {
      const response = await deleteMotherTongue(item.attributes.uid || "");

      if (response.data?.success) {
        toggleModal();
      }
    } catch (error) {
      console.error("Error during tool deletion:", error);
    }
  };

  useEffect(() => {
    if (isModalOpen) {
      refetchMotherTongue();
    }
  }, [isModalOpen, refetchMotherTongue]);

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
        <MotherTonguesModalBody
          isEditAction={isEditAction}
          isDeleteAction={isDeleteAction}
          form={form}
          formName={formName}
          title={translator("employeeMasters.motherTongues.edit")}
          handleFormSubmit={isDeleteAction ? handleOnDelete : handleOnUpdate}
          initialValues={initialValues}
        />
      )}
    </NewCustomActionPopoverComponent>
  );
};

export default MotherTongueActionPopoverContainer;
